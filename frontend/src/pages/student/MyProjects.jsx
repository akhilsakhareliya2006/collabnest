import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api.js';
import ProjectForm from '../../components/projects/ProjectForm.jsx';
import Loading from '../../components/common/Loading.jsx';
import toast from 'react-hot-toast';
import { PlusIcon, TrashIcon } from '../../components/common/Icons.jsx';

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
    <div className="m-8 space-y-6">
      <div className="card bg-blue-900/100 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl text-white">
        <div className="flex flex-wrap gap-4 justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold">My Projects</h1>
            <p className="mt-2 text-white-100">
              Manage your project portfolio and keep your team progress up to date.
            </p>
          </div>
          <button onClick={() => setShowForm(true)} className="inline-flex items-center gap-2 rounded-lg bg-white text-black px-4 py-2 font-semibold hover:bg-primary-50 transition-colors">
            <PlusIcon className="w-4 h-4" />
            Create New Project
          </button>
        </div>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-lg bg-white/10 px-4 py-3">
            <p className="text-xs uppercase tracking-wider text-white">Total Projects</p>
            <p className="text-2xl font-bold">{projects.length}</p>
          </div>
          <div className="rounded-lg bg-white/10 px-4 py-3">
            <p className="text-xs uppercase tracking-wider text-white">Approved</p>
            <p className="text-2xl font-bold">{projects.filter((project) => project.status === 'approved').length}</p>
          </div>
          <div className="rounded-lg bg-white/10 px-4 py-3">
            <p className="text-xs uppercase tracking-wider text-white">Pending</p>
            <p className="text-2xl font-bold">{projects.filter((project) => project.status === 'pending').length}</p>
          </div>
        </div>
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
          <p className="text-gray-600 dark:text-gray-400 mb-4">You have not created any projects yet.</p>
          <button onClick={() => setShowForm(true)} className=" border-2 border-dashed  border-indigo-900 inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-lg bg-white text-blue-900 font-medium shadow-md hover:bg-blue-100 hover:shadow-lg hover:scale-105 transition-all duration-300">
            <PlusIcon className="w-4 h-4" />
            Create Your First Project
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((project) => (
            <div key={project._id} className="card hover:shadow-lg transition-shadow">
              <div className="flex flex-wrap justify-between items-start gap-4">
                <div className="flex-1 min-w-[240px]">
                  <Link to={`/projects/${project._id}`}>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white hover:text-blue-500 dark:hover:text-blue-400 transition-colors">                    </h3>
                  </Link>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">{project.description}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <span className="px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-700">
                      Team: {project.teamMembers?.length || 0}/{project.maxTeamSize}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-700">
                      Progress: {project.progress || 0}%
                    </span>
                    <span className={`px-2.5 py-1 rounded-md text-xs font-medium ${project.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                      project.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                        'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                      }`}>
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link to={`/projects/${project._id}`} className="btn-secondary text-sm">
                    View
                  </Link>
                  <button
                    onClick={() => handleDelete(project._id)}
                    className="inline-flex items-center gap-2 rounded-lg bg-red-100 hover:bg-red-200 text-red-700 dark:bg-red-900 dark:hover:bg-red-800 dark:text-red-200 font-medium py-2 px-4 transition-colors"
                  >
                    <TrashIcon className="w-4 h-4" />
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

