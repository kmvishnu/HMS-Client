import { useMutation, useQuery } from '@tanstack/react-query';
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
      const { data } = await client.post('/bookings/preview', params);
      return data;
    },
  });
};

export const useCreateBooking = () => {
  return useMutation({
    mutationFn: async (bookingData: any) => {
      const { data } = await client.post('/bookings', bookingData);
      return data;
    },
    onSuccess: () => {
      toast.success('Booking created successfully!');
    },
  });
};

export const useMyBookings = () => {
  return useQuery({
    queryKey: ['bookings'],
    queryFn: async () => {
      const { data } = await client.get('/bookings/my-bookings');
      return data;
    },
  });
};
