import { useState, useEffect } from 'react';
import api from '../../services/api.js';
import StatsCard from '../../components/dashboard/StatsCard.jsx';
import ProjectCard from '../../components/projects/ProjectCard.jsx';
import Loading from '../../components/common/Loading.jsx';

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
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Faculty Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Review and approve project proposals, monitor progress.
        </p>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatsCard
            title="Total Projects"
            value={stats.totalProjects}
            icon="📁"
            color="primary"
          />
          <StatsCard
            title="Pending Approval"
            value={stats.pendingProjects}
            icon="⏳"
            color="yellow"
          />
          <StatsCard
            title="In Progress"
            value={stats.inProgressProjects}
            icon="🚀"
            color="blue"
          />
          <StatsCard
            title="Completed"
            value={stats.completedProjects}
            icon="✅"
            color="green"
          />
        </div>
      )}

      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Pending Approval</h2>
          <a href="/faculty/pending" className="text-primary-600 hover:text-primary-700">
            View All →
          </a>
        </div>
        {pendingProjects.length === 0 ? (
          <div className="card text-center py-12">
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

