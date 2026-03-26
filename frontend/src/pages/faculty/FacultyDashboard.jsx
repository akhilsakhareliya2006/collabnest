import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api.js';
import StatsCard from '../../components/dashboard/StatsCard.jsx';
import ProjectCard from '../../components/projects/ProjectCard.jsx';
import Loading from '../../components/common/Loading.jsx';
import {
  CheckCircleIcon,
  ChartIcon,
  ClockIcon,
  FolderIcon,
  RocketIcon
} from '../../components/common/Icons.jsx';

const FacultyDashboard = () => {
  const [stats, setStats] = useState(null);
  const [pendingProjects, setPendingProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsData, projectsData] = await Promise.all([
        api.get('/projects/stats'),
        api.get('/projects?status=pending&limit=6')
      ]);

      setStats(statsData.stats);
      setPendingProjects(projectsData.projects);
    } catch (error) {
      // Error handled by interceptor
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="space-y-6">
      <div className="card bg-blue-900/100 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl text-white">
        <h1 className="text-3xl font-bold mb-2">Faculty Dashboard</h1>
        <p className="text-primary-100 max-w-2xl">
          Review project proposals, mentor student teams, and keep academic outcomes on track.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/faculty/pending"
            className="inline-flex items-center gap-2 rounded-lg bg-white text-primary-700 px-4 py-2 font-medium hover:bg-primary-50 transition-colors"
          >
            <ClockIcon className="w-4 h-4" />
            Pending Approvals
          </Link>
          <Link
            to="/faculty/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-primary-300/40 bg-primary-500/20 px-4 py-2 font-medium hover:bg-primary-500/35 transition-colors"
          >
            <FolderIcon className="w-4 h-4" />
            All Projects
          </Link>
          <Link
            to="/faculty/analytics"
            className="inline-flex items-center gap-2 rounded-lg border border-primary-300/40 bg-primary-500/20 px-4 py-2 font-medium hover:bg-primary-500/35 transition-colors"
          >
            <ChartIcon className="w-4 h-4" />
            Analytics
          </Link>
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatsCard
            title="Total Projects"
            value={stats.totalProjects}
            icon={<FolderIcon className="w-6 h-6" />}
            color="primary"
          />
          <StatsCard
            title="Pending Approval"
            value={stats.pendingProjects}
            icon={<ClockIcon className="w-6 h-6" />}
            color="yellow"
          />
          <StatsCard
            title="In Progress"
            value={stats.inProgressProjects}
            icon={<RocketIcon className="w-6 h-6" />}
            color="primary"
          />
          <StatsCard
            title="Completed"
            value={stats.completedProjects}
            icon={<CheckCircleIcon className="w-6 h-6" />}
            color="green"
          />
        </div>
      )}

      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Pending Approval</h2>
          <Link to="/faculty/pending" className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium">
            View All
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        {pendingProjects.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 dark:border-gray-600 text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">No pending projects</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pendingProjects.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FacultyDashboard;

