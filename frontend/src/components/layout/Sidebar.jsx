import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { USER_ROLES } from '../../utils/constants.js';

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const studentLinks = [
    { path: '/student/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/student/projects', label: 'My Projects', icon: '📁' },
    { path: '/student/browse', label: 'Browse Projects', icon: '🔍' },
    { path: '/student/profile', label: 'Profile', icon: '👤' }
  ];

  const facultyLinks = [
    { path: '/faculty/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/faculty/projects', label: 'All Projects', icon: '📁' },
    { path: '/faculty/pending', label: 'Pending Approval', icon: '⏳' },
    { path: '/faculty/analytics', label: 'Analytics', icon: '📈' }
  ];

  const adminLinks = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/admin/users', label: 'Users', icon: '👥' },
    { path: '/admin/projects', label: 'Projects', icon: '📁' },
    { path: '/admin/analytics', label: 'Analytics', icon: '📈' }
  ];

  const getLinks = () => {
    if (user?.role === USER_ROLES.ADMIN) return adminLinks;
    if (user?.role === USER_ROLES.FACULTY) return facultyLinks;
    return studentLinks;
  };

  const links = getLinks();

  return (
    <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 min-h-screen fixed left-0 top-0 pt-16">
      <nav className="p-4 space-y-2">
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <span className="text-xl">{link.icon}</span>
              <span className="font-medium">{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;

