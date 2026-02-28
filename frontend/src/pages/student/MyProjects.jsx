import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api.js';
import ProjectCard from '../../components/projects/ProjectCard.jsx';
import ProjectForm from '../../components/projects/ProjectForm.jsx';
import Loading from '../../components/common/Loading.jsx';
import toast from 'react-hot-toast';

const MyProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const data = await api.get('/projects/my-projects');
      setProjects(data.projects || []);
    } catch (error) {
      // Error handled by interceptor
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;

    try {
      await api.delete(`/projects/${id}`);
      toast.success('Project deleted');
      fetchProjects();
    } catch (error) {
      // Error handled by interceptor
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Projects</h1>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          Create New Project
        </button>
      </div>

      {showForm && (
        <ProjectForm
          onSuccess={() => {
            setShowForm(false);
            fetchProjects();
          }}
          onCancel={() => setShowForm(false)}
        />
      )}

      {projects.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-600 dark:text-gray-400 mb-4">You haven't created any projects yet</p>
          <button onClick={() => setShowForm(true)} className="btn-primary">
            Create Your First Project
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((project) => (
            <div key={project._id} className="card">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <Link to={`/projects/${project._id}`}>
                    <h3 className="text-xl font-semibold hover:text-primary-600 dark:hover:text-primary-400">
                      {project.title}
                    </h3>
                  </Link>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">{project.description}</p>
                  <div className="mt-4 flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                    <span>Team: {project.teamMembers?.length || 0}/{project.maxTeamSize}</span>
                    <span>Progress: {project.progress || 0}%</span>
                    <span className={`px-2 py-1 rounded text-xs ${
                      project.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                      project.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                      'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2 ml-4">
                  <Link to={`/projects/${project._id}`} className="btn-secondary text-sm">
                    View
                  </Link>
                  <button
                    onClick={() => handleDelete(project._id)}
                    className="btn-secondary text-sm bg-red-100 hover:bg-red-200 dark:bg-red-900 dark:hover:bg-red-800"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyProjects;

