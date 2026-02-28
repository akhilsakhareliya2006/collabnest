import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api.js';
import StatsCard from '../../components/dashboard/StatsCard.jsx';
import ProjectCard from '../../components/projects/ProjectCard.jsx';
import Loading from '../../components/common/Loading.jsx';

const StudentDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentProjects, setRecentProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [projectsData, myProjectsData] = await Promise.all([
        api.get('/projects?limit=6'),
        api.get('/projects/my-projects')
      ]);

      setRecentProjects(projectsData.projects);
      
      const myProjects = myProjectsData.projects || [];
      setStats({
        totalProjects: myProjects.length,
        activeProjects: myProjects.filter(p => p.status === 'in-progress').length,
        completedProjects: myProjects.filter(p => p.status === 'completed').length
      });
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
          Student Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Welcome! Manage your projects and collaborate with your team.
        </p>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsCard
            title="My Projects"
            value={stats.totalProjects}
            icon="📁"
            color="primary"
          />
          <StatsCard
            title="Active Projects"
            value={stats.activeProjects}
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
          <h2 className="text-2xl font-bold">Recent Projects</h2>
          <Link to="/student/browse" className="text-primary-600 hover:text-primary-700">
            View All →
          </Link>
        </div>
        {recentProjects.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">No projects found</p>
            <Link to="/student/browse" className="btn-primary mt-4 inline-block">
              Browse Projects
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentProjects.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;

