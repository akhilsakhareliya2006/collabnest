import { useState, useEffect } from 'react';
import api from '../../services/api.js';
import StatsCard from '../../components/dashboard/StatsCard.jsx';
import Loading from '../../components/common/Loading.jsx';

const AdminDashboard = () => {
  const [userStats, setUserStats] = useState(null);
  const [projectStats, setProjectStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await api.get('/admin/dashboard');

      const { totalUsers, totalProjects, totalJoinRequests } =
        response.data.data;

      // Temporary structured data for UI compatibility
      setUserStats({
        totalUsers,
        students: 0,   // You can calculate later
        faculty: 0,
        admins: 0
      });

      setProjectStats({
        totalProjects,
        pendingProjects: 0,
        inProgressProjects: 0,
        completedProjects: 0,
        completionRate: 0,
        techStackStats: [],
        totalJoinRequests
      });

    } catch (error) {
      console.error('Dashboard Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Admin Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Overview of platform statistics and management.
        </p>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">User Statistics</h2>
        {userStats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StatsCard
              title="Total Users"
              value={userStats.totalUsers}
              icon="👥"
              color="primary"
            />
            <StatsCard
              title="Students"
              value={userStats.students}
              icon="🎓"
              color="blue"
            />
            <StatsCard
              title="Faculty"
              value={userStats.faculty}
              icon="👨‍🏫"
              color="purple"
            />
            <StatsCard
              title="Admins"
              value={userStats.admins}
              icon="👤"
              color="green"
            />
          </div>
        )}
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Project Statistics</h2>
        {projectStats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StatsCard
              title="Total Projects"
              value={projectStats.totalProjects}
              icon="📁"
              color="primary"
            />
            <StatsCard
              title="Pending"
              value={projectStats.pendingProjects}
              icon="⏳"
              color="yellow"
            />
            <StatsCard
              title="In Progress"
              value={projectStats.inProgressProjects}
              icon="🚀"
              color="blue"
            />
            <StatsCard
              title="Completed"
              value={projectStats.completedProjects}
              icon="✅"
              color="green"
            />
          </div>
        )}
      </div>

      {projectStats && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Completion Rate</h3>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                <div
                  className="bg-primary-600 h-4 rounded-full transition-all"
                  style={{ width: `${projectStats.completionRate}%` }}
                ></div>
              </div>
            </div>
            <span className="text-2xl font-bold">{projectStats.completionRate}%</span>
          </div>
        </div>
      )}

      {projectStats?.techStackStats && projectStats.techStackStats.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Popular Tech Stack</h3>
          <div className="space-y-2">
            {projectStats.techStackStats.slice(0, 5).map((tech, index) => (
              <div key={index} className="flex justify-between items-center">
                <span>{tech._id}</span>
                <span className="font-semibold">{tech.count} projects</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

