import { useMutation, useQueryClient } from '@tanstack/react-query';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export const useLogin = () => {
  const { login } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (credentials: any) => {
      const { data } = await client.post('/auth/login', credentials);
      return data;
    },
    onSuccess: (data) => {
      const { user, accessToken, refreshToken } = data.data;
      login(user, accessToken, refreshToken);
      queryClient.invalidateQueries({ queryKey: ['user'] });
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      toast.success(`Welcome back, ${user.name}!`);
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: async (userData: any) => {
      const { data } = await client.post('/auth/register', userData);
      return data;
    },
    onSuccess: () => {
      toast.success('Registration successful! Please login.');
    },
  });
};
