import { useQuery } from '@tanstack/react-query';
import client from './client';

export interface Hotel {
  id: string;
  name: string;
  location: string;
  description: string;
  images: string[];
  minPrice: number;
  rating?: number;
  features: string[];
}

export interface HomeData {
  featuredHotels: Hotel[];
  topLocations: string[];
}

export interface SearchResult {
  hotelId: number;
  name: string;
  location: string;
  minPrice: number;
  available: boolean;
  thumbnail: string | null;
}

export const useHomeData = () => {
  return useQuery({
    queryKey: ['home'],
    queryFn: async () => {
      const response = await client.get<any>('/public/home');
      const data = response.data.data;
      
      return {
        featuredHotels: data.featuredHotels.map((h: any) => ({
          id: h.id.toString(),
          name: h.name,
          location: h.location,
          images: h.image_urls || [],
          minPrice: parseFloat(h.starting_price) || 0,
        })),
        topLocations: data.topLocations || [],
      } as HomeData;
    },
  });
};

export const useLocations = (query: string) => {
  return useQuery({
    queryKey: ['locations', query],
    queryFn: async () => {
      if (!query) return [];
      const response = await client.get<any>(`/public/locations?q=${query}`);
      return response.data.data as string[];
    },
    enabled: query.length > 2,
  });
};

export const useSearch = (params: any, enabled = true) => {
  return useQuery({
    queryKey: ['search', params],
    queryFn: async () => {
      const response = await client.get<any>('/public/search', { params });
      return response.data.data.map((h: any) => ({
        id: h.hotelId.toString(),
        name: h.name,
        location: h.location,
        images: h.thumbnail ? [h.thumbnail] : [],
        minPrice: h.minPrice || 0,
      })) as Hotel[];
    },
    enabled,
    placeholderData: (previousData) => previousData,
  });
};

export const useHotelDetails = (id: string, checkIn?: string, checkOut?: string) => {
  return useQuery({
    queryKey: ['hotel', id, checkIn, checkOut],
    queryFn: async () => {
      const response = await client.get<any>(`/public/hotels/${id}`, {
        params: { checkIn, checkOut },
      });
      const h = response.data.data;
      
      // Compute minPrice from roomTypes if not at root
      const prices = h.roomTypes?.map((r: any) => parseFloat(r.price)).filter((p: number) => !isNaN(p) && p > 0) || [];
      const derivedMinPrice = prices.length > 0 ? Math.min(...prices) : 0;

      // Derive root availability if not provided (should be true if any room is available)
      const derivedAvailability = h.available !== undefined ? Boolean(h.available) : (h.roomTypes?.some((r: any) => r.available !== false) ?? false);

      const finalMinPrice = h.minPrice || parseFloat(h.starting_price) || derivedMinPrice || 0;

      const transformed = {
        ...h,
        id: h.id.toString(),
        images: h.image_urls || h.images || [],
        minPrice: finalMinPrice,
        available: derivedAvailability,
        roomTypes: h.roomTypes?.map((r: any) => ({
          ...r,
          images: r.images?.map((img: any) => typeof img === 'string' ? img : img.image_url).filter(Boolean) || []
        })) || []
      };

      console.log('Hotel details transformed:', transformed);
      return transformed;
    },
  });
};
