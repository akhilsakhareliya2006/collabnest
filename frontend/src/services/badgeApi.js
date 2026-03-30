import api from './api.js';

export const getMyBadges = async () => {
  const response = await api.get('/badges/my-badges');
  // the api.js interceptor automatically unwraps response.data
  // so response IS the data block already
  return response;
};

export const getUserBadges = async (userId) => {
  const response = await api.get(`/badges/user/${userId}`);
  return response;
};
