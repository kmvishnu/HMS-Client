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

export const useHomeData = () => {
  return useQuery({
    queryKey: ['home'],
    queryFn: async () => {
      const { data } = await client.get<HomeData>('/public/home');
      return data;
    },
  });
};

export const useLocations = (query: string) => {
  return useQuery({
    queryKey: ['locations', query],
    queryFn: async () => {
      if (!query) return [];
      const { data } = await client.get<string[]>(`/public/locations?q=${query}`);
      return data;
    },
    enabled: query.length > 2,
  });
};

export const useSearch = (params: any) => {
  return useQuery({
    queryKey: ['search', params],
    queryFn: async () => {
      const { data } = await client.get('/public/search', { params });
      return data;
    },
    placeholderData: (previousData) => previousData,
  });
};

export const useHotelDetails = (id: string, checkIn?: string, checkOut?: string) => {
  return useQuery({
    queryKey: ['hotel', id, checkIn, checkOut],
    queryFn: async () => {
      const { data } = await client.get(`/public/hotels/${id}`, {
        params: { checkIn, checkOut },
      });
      return data;
    },
  });
};
