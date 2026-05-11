import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userService } from '../services/userService';
import { User } from '../types/user';
import { message } from 'antd';

export const useUsers = (limit = 30, skip = 0) => {
  return useQuery({
    queryKey: ['users', { limit, skip }],
    queryFn: () => userService.getUsers(limit, skip),
  });
};

export const useSearchUsers = (query: string) => {
  return useQuery({
    queryKey: ['users', 'search', query],
    queryFn: () => userService.searchUsers(query),
    enabled: !!query, // Only run when query is not empty
  });
};

export const useUser = (id: number) => {
  return useQuery({
    queryKey: ['user', id],
    queryFn: () => userService.getUserById(id),
    enabled: !!id,
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<User> }) =>
      userService.updateUser(id, data),
    onSuccess: (updatedUser) => {
      // Update local cache
      queryClient.setQueryData(['user', updatedUser.id], updatedUser);
      // Optional: invalidate users list if we wanted to reflect changes there
      // queryClient.invalidateQueries({ queryKey: ['users'] });
      message.success('User updated successfully!');
    },
    onError: () => {
      message.error('Failed to update user.');
    },
  });
};
