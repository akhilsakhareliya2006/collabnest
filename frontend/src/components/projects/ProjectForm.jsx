import { useState, useEffect } from 'react';
import api from '../../services/api.js';
import toast from 'react-hot-toast';

const ProjectForm = ({ project, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    maxTeamSize: 4,
    requiredSkills: '',
    techStack: '',
    department: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title || '',
        description: project.description || '',
        maxTeamSize: project.maxTeamSize || 4,
        requiredSkills: project.requiredSkills?.join(', ') || '',
        techStack: project.techStack?.join(', ') || '',
        department: project.department || ''
      });
    }
  }, [project]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = {
        ...formData,
        requiredSkills: formData.requiredSkills.split(',').map(s => s.trim()).filter(Boolean),
        techStack: formData.techStack.split(',').map(s => s.trim()).filter(Boolean),
        maxTeamSize: parseInt(formData.maxTeamSize)
      };

      if (project) {
        await api.put(`/projects/${project._id}`, data);
        toast.success('Project updated successfully!');
      } else {
        await api.post('/projects', data);
        toast.success('Project created successfully!');
      }

      if (onSuccess) onSuccess();
    } catch (error) {
      // Error handled by interceptor
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Project Title *
        </label>
        <input
          type="text"
          name="title"
          required
          className="input-field"
          value={formData.title}
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Description *
        </label>
        <textarea
          name="description"
          required
          rows="5"
          className="input-field"
          value={formData.description}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Max Team Size *
          </label>
          <input
            type="number"
            name="maxTeamSize"
            required
            min="2"
            max="10"
            className="input-field"
            value={formData.maxTeamSize}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Department *
          </label>
          <input
            type="text"
            name="department"
            required
            className="input-field"
            value={formData.department}
            onChange={handleChange}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Required Skills (comma-separated) *
        </label>
        <input
          type="text"
          name="requiredSkills"
          required
          className="input-field"
          placeholder="e.g., React, Node.js, MongoDB"
          value={formData.requiredSkills}
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Tech Stack (comma-separated)
        </label>
        <input
          type="text"
          name="techStack"
          className="input-field"
          placeholder="e.g., MERN Stack, Docker"
          value={formData.techStack}
          onChange={handleChange}
        />
      </div>

      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? 'Saving...' : project ? 'Update Project' : 'Create Project'}
      </button>
    </form>
  );
};

export default ProjectForm;

