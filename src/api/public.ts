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

export const useSearch = (params: any) => {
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
      return {
        ...h,
        id: h.id.toString(),
        images: h.image_urls || h.images || [],
        minPrice: parseFloat(h.starting_price) || h.minPrice || 0,
      };
    },
  });
};
