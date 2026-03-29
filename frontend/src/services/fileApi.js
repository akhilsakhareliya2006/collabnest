import api from './api.js';

const fileApi = {
  // Upload file
  uploadFile: async (projectId, file) => {
    const formData = new FormData();
    formData.append('file', file); // ✅ only file

    const response = await api.post(`/files/upload/${projectId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        console.log(`Upload progress: ${percentCompleted}%`);
      }
    });

    return response;
  },

  // Get project files
  getProjectFiles: async (projectId) => {
    const response = await api.get(`/files/${projectId}`);
    return response;
  },

  // Delete file
  deleteFile: async (fileId) => {
    const response = await api.delete(`/files/${fileId}`);
    return response;
  }
};

export default fileApi;