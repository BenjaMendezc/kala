import axios from 'axios';
import { User, UsersResponse } from '../types/user';

const apiClient = axios.create({
  baseURL: 'https://dummyjson.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const userService = {
  /**
   * Fetch users with optional pagination
   */
  getUsers: async (limit: number = 30, skip: number = 0): Promise<UsersResponse> => {
    const { data } = await apiClient.get<UsersResponse>('/users', {
      params: { limit, skip },
    });
    return data;
  },

  /**
   * Search users by name query
   */
  searchUsers: async (query: string): Promise<UsersResponse> => {
    const { data } = await apiClient.get<UsersResponse>('/users/search', {
      params: { q: query },
    });
    return data;
  },

  /**
   * Get single user by ID
   */
  getUserById: async (id: number): Promise<User> => {
    const { data } = await apiClient.get<User>(`/users/${id}`);
    return data;
  },

  /**
   * Update user (Simulated PUT)
   */
  updateUser: async (id: number, userData: Partial<User>): Promise<User> => {
    const { data } = await apiClient.put<User>(`/users/${id}`, userData);
    return data;
  },
};
