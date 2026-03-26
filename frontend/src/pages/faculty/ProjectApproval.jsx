import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api.js';
import Loading from '../../components/common/Loading.jsx';
import toast from 'react-hot-toast';
import {
  CheckCircleIcon,
  ClockIcon,
  EyeIcon,
  MessageIcon,
  XCircleIcon
} from '../../components/common/Icons.jsx';

const ProjectApproval = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending');
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchProjects();
  }, [filter]);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const [projectsData, statsData] = await Promise.all([
        api.get(`/projects?status=${filter}`),
        api.get('/projects/stats')
      ]);
      setProjects(projectsData.projects || []);
      setStats(statsData.stats || null);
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

  const filters = [
    { key: 'pending', label: 'Pending', icon: ClockIcon, accent: 'text-amber-600' },
    { key: 'approved', label: 'Approved', icon: CheckCircleIcon, accent: 'text-emerald-600' },
    { key: 'rejected', label: 'Rejected', icon: XCircleIcon, accent: 'text-rose-600' }
  ];

  return (
    <div className="space-y-6">
      <div className="card bg-blue-900/100 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl text-white">
        <h1 className="text-3xl font-bold mb-2">Project Approval</h1>
        <p className="text-orange-100 max-w-2xl">
          Review submissions, provide feedback, and approve quality projects for student teams.
        </p>
        {stats && (
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-lg bg-white/15 px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-orange-100">Pending</p>
              <p className="text-2xl font-semibold">{stats.pendingProjects}</p>
            </div>
            <div className="rounded-lg bg-white/15 px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-orange-100">In Progress</p>
              <p className="text-2xl font-semibold">{stats.inProgressProjects}</p>
            </div>
            <div className="rounded-lg bg-white/15 px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-orange-100">Completed</p>
              <p className="text-2xl font-semibold">{stats.completedProjects}</p>
            </div>
          </div>
        )}
      </div>

      <div className="card">
        <div className="flex flex-wrap gap-2">
          {filters.map((item) => {
            const Icon = item.icon;
            const active = filter === item.key;
            return (
              <button
                key={item.key}
                onClick={() => setFilter(item.key)}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 font-medium transition-colors ${
                  active
                    ? 'bg-primary-600 border-primary-600 text-white'
                    : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-white' : item.accent}`} />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {projects.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">No projects found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((project) => (
            <div key={project._id} className="card hover:shadow-lg transition-shadow">
              <div className="flex flex-wrap justify-between items-start gap-4">
                <div className="flex-1 min-w-[250px]">
                  <Link to={`/projects/${project._id}`}>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400">
                      {project.title}
                    </h3>
                  </Link>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">{project.description}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                      project.status === 'approved'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : project.status === 'rejected'
                        ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    }`}>
                      {project.status}
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
                      Team: {project.teamMembers?.length || 0}/{project.maxTeamSize}
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
                      Progress: {project.progress || 0}%
                    </span>
                  </div>
                  {project.facultyFeedback && (
                    <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800 rounded-lg">
                      <p className="text-sm text-amber-900 dark:text-amber-100">
                        <strong>Feedback:</strong> {project.facultyFeedback}
                      </p>
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link to={`/projects/${project._id}`} className="btn-secondary text-sm inline-flex items-center gap-2">
                    <EyeIcon className="w-4 h-4" />
                    View Details
                  </Link>
                  {project.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleApprove(project._id)}
                        className="btn-primary text-sm inline-flex items-center gap-2"
                      >
                        <CheckCircleIcon className="w-4 h-4" />
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(project._id)}
                        className="inline-flex items-center gap-2 rounded-lg bg-red-100 hover:bg-red-200 text-red-700 dark:bg-red-900 dark:hover:bg-red-800 dark:text-red-100 font-medium py-2 px-4 transition-colors text-sm"
                      >
                        <XCircleIcon className="w-4 h-4" />
                        Reject
                      </button>
                      <button
                        onClick={() => handleFeedback(project._id)}
                        className="btn-secondary text-sm inline-flex items-center gap-2"
                      >
                        <MessageIcon className="w-4 h-4" />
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

