import api from './api.js';

const generateCertificates = (projectId, options = {}) => api.post(`/certificates/generate/${projectId}`, options);
const getProjectCertificates = (projectId) => api.get(`/certificates/project/${projectId}`);
const getMyCertificates = () => api.get('/certificates/my');

export default {
  generateCertificates,
  getProjectCertificates,
  getMyCertificates
};
