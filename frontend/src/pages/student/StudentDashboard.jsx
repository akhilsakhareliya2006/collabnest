import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api.js';
import StatsCard from '../../components/dashboard/StatsCard.jsx';
import ProjectCard from '../../components/projects/ProjectCard.jsx';
import Loading from '../../components/common/Loading.jsx';
import { CheckCircleIcon, FolderIcon, RocketIcon, SearchIcon } from '../../components/common/Icons.jsx';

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
    <div className="m-8 space-y-6">
      <div className="card bg-blue-900/100 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl text-white">
        <h1 className="text-3xl font-bold mb-2">Student Dashboard</h1>
        <p className="text-white-100 max-w-2xl">
          Track your progress, explore opportunities, and collaborate with your team from one place.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/student/projects"
            className="inline-flex items-center gap-2 rounded-lg bg-white text-black px-4 py-2 font-medium hover:bg-primary-50 transition-colors"
          >
            <FolderIcon className="w-4 h-4" />
            My Projects
          </Link>
          <Link
            to="/student/browse"
            className="inline-flex items-center gap-2 rounded-lg border border-white bg-transparent px-4 py-2 font-medium hover:bg-blue-800 transition-colors"
          >
            <SearchIcon className="w-4 h-4" />
            Browse Projects
          </Link>
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsCard
            title="My Projects"
            value={stats.totalProjects}
            icon={<FolderIcon className="w-6 h-6" />}
            color="blue"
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
            icon={<CheckCircleIcon className="w-6 h-6" />}
            color="green"
          />
        </div>
      )}

      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Recent Projects</h2>
          <Link to="/student/browse" className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium">
            View All
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        {recentProjects.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">No projects found</p>
            <Link
              to="/student/browse"
              className=" border-2 border-dashed  border-indigo-900 inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-lg bg-white text-blue-900 font-medium shadow-md hover:bg-blue-100 hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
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

