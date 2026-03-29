import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import fileApi from '../../services/fileApi.js';
import Loading from '../common/Loading.jsx';
import {
  CloudArrowUpIcon,
  DocumentIcon,
  PhotoIcon,
  ArchiveBoxIcon,
  TrashIcon,
  ArrowDownTrayIcon,
  XMarkIcon
} from '../common/Icons.jsx';

const ProjectFiles = () => {
  const { id: projectId } = useParams();

  console.log("Project ID:", projectId);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchFiles();
  }, [projectId]);

  const fetchFiles = async () => {
    try {
      const response = await fileApi.getProjectFiles(projectId);
      if (response && response.files) {
        setFiles(response.files);
      }
    } catch (error) {
      toast.error('Failed to load files');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (file) => {
    if (!file) return;

    // Validate file type
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png', 'application/zip', 'application/x-zip-compressed'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Invalid file type. Only PDF, JPG, PNG, and ZIP files are allowed.');
      return;
    }

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size too large. Maximum size is 10MB.');
      return;
    }

    setUploading(true);
    try {
      await fileApi.uploadFile(projectId, file);
      toast.success('File uploaded successfully');
      fetchFiles(); // Refresh file list
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to upload file');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteFile = async (fileId) => {
    if (!window.confirm('Are you sure you want to delete this file?')) return;

    try {
      await fileApi.deleteFile(fileId);
      toast.success('File deleted successfully');
      setFiles(files.filter(file => file._id !== fileId));
    } catch (error) {
      toast.error('Failed to delete file');
    }
  };

  const handleDownload = async (fileUrl, fileName) => {
    try {
      const isLocalUrl = !fileUrl.startsWith('http');
      
      if (!isLocalUrl) {
        // External URLs (like Cloudinary) block CORS and might restrict 'fl_attachment' for PDFs.
        // We gracefully open the raw file directly in a new tab where users can read or save it naturally.
        const link = document.createElement('a');
        link.href = fileUrl;
        link.target = '_blank';
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }

      // For local fallback URLs, use Blob fetch to bypass cross-origin restrictions locally
      const backendBaseUrl = 'http://localhost:5000';
      const baseUrl = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : backendBaseUrl;
      const cleanPath = fileUrl.replace(/\\/g, '/').replace(/^\/?uploads\//, 'uploads/');
      const formattedUrl = `${baseUrl}/${cleanPath}`;

      toast.loading('Downloading file...', { id: 'download' });
      const response = await fetch(formattedUrl);
      if (!response.ok) throw new Error('File not found');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Download complete', { id: 'download' });
    } catch (error) {
      toast.error('Failed to download file', { id: 'download' });
    }
  };

  const getFileIcon = (fileType) => {
    switch (fileType) {
      case 'pdf':
        return <DocumentIcon className="w-8 h-8 text-red-500" />;
      case 'jpg':
      case 'jpeg':
      case 'png':
        return <PhotoIcon className="w-8 h-8 text-blue-500" />;
      case 'zip':
        return <ArchiveBoxIcon className="w-8 h-8 text-yellow-500" />;
      default:
        return <DocumentIcon className="w-8 h-8 text-gray-500" />;
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Drag and drop handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0]);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="text-2xl font-bold mb-4">Project Files</h2>

        {/* Upload Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${dragActive
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
            : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
            }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <CloudArrowUpIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <p className="text-lg mb-2">
            {uploading ? 'Uploading...' : 'Drag & drop files here or click to browse'}
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Supported formats: PDF, JPG, PNG, ZIP (max 10MB)
          </p>
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileInputChange}
            accept=".pdf,.jpg,.jpeg,.png,.zip"
            className="hidden"
            disabled={uploading}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="btn-primary"
          >
            {uploading ? 'Uploading...' : 'Choose File'}
          </button>
        </div>
      </div>

      {/* Files List */}
      <div className="card">
        <h3 className="text-xl font-semibold mb-4">Uploaded Files ({files.length})</h3>

        {files.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <DocumentIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No files uploaded yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {files.map((file) => (
              <div
                key={file._id}
                className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <div className="flex items-center space-x-4">
                  {getFileIcon(file.fileType)}
                  <div>
                    <h4 className="font-medium">{file.fileName}</h4>
                    <p className="text-sm text-gray-500">
                      Uploaded by {file.uploadedBy.name} on {new Date(file.uploadedAt).toLocaleDateString()}
                    </p>
                    <p className="text-xs text-gray-400">{formatFileSize(file.fileSize)}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleDownload(file.fileUrl, file.fileName)}
                    className="p-2 text-gray-500 hover:text-blue-500 transition-colors"
                    title="Download"
                  >
                    <ArrowDownTrayIcon className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDeleteFile(file._id)}
                    className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                    title="Delete"
                  >
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectFiles;