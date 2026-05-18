import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import client from '../api/client';
import toast from 'react-hot-toast';

export interface BookingPreviewParams {
  roomTypeId: string;
  checkIn: string;
  checkOut: string;
}

export const useBookingPreview = () => {
  return useMutation({
    mutationFn: async (params: BookingPreviewParams) => {
      const response = await client.post<any>('/bookings/preview', params);
      const d = response.data.data;
      return {
        ...d,
        totalPrice: d.totalAmount, // Map for UI consistency
      };
    },
  });
};

export const useCreateBooking = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (bookingData: any) => {
      const response = await client.post<any>('/bookings', bookingData);
      const d = response.data.data;
      return {
        ...d,
        checkIn: d.check_in,
        checkOut: d.check_out,
        totalPrice: d.total_amount, // Map for UI consistency
      };
    },
    onSuccess: () => {
      toast.success('Booking created successfully!');
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
  });
};

export const useMyBookings = () => {
  return useQuery({
    queryKey: ['bookings'],
    queryFn: async () => {
      const response = await client.get<any>('/bookings/my-bookings');
      const bookings = response.data.data;
      
      return bookings.map((b: any) => ({
        ...b,
        checkIn: b.check_in,
        checkOut: b.check_out,
        totalPrice: b.total_amount,
        hotelName: b.hotel_name,
        roomTypeName: b.room_type_name,
        hotelLocation: b.location || 'N/A',
        hotelImage: b.hotel_image_urls?.[0] || b.hotel_thumbnail || null,
        // Ensure guests is at least an empty array if missing
        guests: b.guests || [],
      }));
    },
  });
};
