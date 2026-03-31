import api from './api.js';

export const uploadProfileImage = (formData) => {
  return api.post('/users/upload-profile', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

export const deleteProfileImage = () => {
  return api.delete('/users/delete-profile');
};

export const getUserProfile = (id) => api.get(`/users/${id}`);

export const updateProfile = (payload) => api.put('/users/profile', payload);
