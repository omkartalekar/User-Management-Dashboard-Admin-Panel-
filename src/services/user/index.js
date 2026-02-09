import axios from 'axios';
import { API_ENDPOINTS } from '../../config/api.config';

export const userService = {
  getAllUsers: async () => {
    try {
      const response = await axios.get(API_ENDPOINTS.USERS);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch users');
    }
  },

  createUser: async (userData) => {
    try {
      const response = await axios.post(API_ENDPOINTS.USERS, userData);
      return response.data;
    } catch (error) {
      throw new Error('Failed to create user');
    }
  },

  updateUser: async (id, userData) => {
    try {
      const response = await axios.put(`${API_ENDPOINTS.USERS}/${id}`, userData);
      return response.data;
    } catch (error) {
      throw new Error('Failed to update user');
    }
  },

  deleteUser: async (id) => {
    try {
      await axios.delete(`${API_ENDPOINTS.USERS}/${id}`);
      return true;
    } catch (error) {
      throw new Error('Failed to delete user');
    }
  }
};
