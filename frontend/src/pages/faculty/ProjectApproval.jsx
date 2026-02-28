import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api.js';
import ProjectCard from '../../components/projects/ProjectCard.jsx';
import Loading from '../../components/common/Loading.jsx';
import toast from 'react-hot-toast';

const ProjectApproval = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending');

  useEffect(() => {
    fetchProjects();
  }, [filter]);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const data = await api.get(`/projects?status=${filter}`);
      setProjects(data.projects || []);
    } catch (error) {
      // Error handled by interceptor
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id, feedback = '') => {
    try {
      await api.put(`/projects/${id}`, {
        status: 'approved',
        facultyFeedback: feedback
      });
      toast.success('Project approved');
      fetchProjects();
    } catch (error) {
      // Error handled by interceptor
    }
  };

  const handleReject = async (id, feedback = '') => {
    try {
      await api.put(`/projects/${id}`, {
        status: 'rejected',
        facultyFeedback: feedback
      });
      toast.success('Project rejected');
      fetchProjects();
    } catch (error) {
      // Error handled by interceptor
    }
  };

  const handleFeedback = async (id) => {
    const feedback = prompt('Enter feedback:');
    if (feedback) {
      try {
        await api.put(`/projects/${id}`, { facultyFeedback: feedback });
        toast.success('Feedback added');
        fetchProjects();
      } catch (error) {
        // Error handled by interceptor
      }
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Project Approval</h1>
        <div className="flex space-x-2">
          <button
            onClick={() => setFilter('pending')}
            className={`btn-secondary ${filter === 'pending' ? 'bg-primary-600 text-white' : ''}`}
          >
            Pending
          </button>
          <button
            onClick={() => setFilter('approved')}
            className={`btn-secondary ${filter === 'approved' ? 'bg-primary-600 text-white' : ''}`}
          >
            Approved
          </button>
          <button
            onClick={() => setFilter('rejected')}
            className={`btn-secondary ${filter === 'rejected' ? 'bg-primary-600 text-white' : ''}`}
          >
            Rejected
          </button>
        </div>
      </div>

      {projects.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">No projects found</p>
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
                  {project.facultyFeedback && (
                    <div className="mt-2 p-2 bg-yellow-50 dark:bg-yellow-900 rounded">
                      <p className="text-sm"><strong>Feedback:</strong> {project.facultyFeedback}</p>
                    </div>
                  )}
                </div>
                <div className="flex space-x-2 ml-4">
                  <Link to={`/projects/${project._id}`} className="btn-secondary text-sm">
                    View Details
                  </Link>
                  {project.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleApprove(project._id)}
                        className="btn-primary text-sm"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(project._id)}
                        className="btn-secondary text-sm bg-red-100 hover:bg-red-200 dark:bg-red-900 dark:hover:bg-red-800"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => handleFeedback(project._id)}
                        className="btn-secondary text-sm"
                      >
                        Add Feedback
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectApproval;

