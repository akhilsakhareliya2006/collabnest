import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { USER_ROLES } from '../../utils/constants.js';
import {
  DashboardIcon,
  FolderIcon,
  SearchIcon,
  UserIcon,
  UsersIcon,
  ClockIcon,
  ChartIcon
} from '../common/Icons.jsx';

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const studentLinks = [
    { path: '/student/dashboard', label: 'Dashboard', icon: DashboardIcon },
    { path: '/student/projects', label: 'My Projects', icon: FolderIcon },
    { path: '/student/browse', label: 'Browse Projects', icon: SearchIcon },
    { path: '/student/profile', label: 'Profile', icon: UserIcon }
  ];

  const facultyLinks = [
    { path: '/faculty/dashboard', label: 'Dashboard', icon: DashboardIcon },
    { path: '/faculty/projects', label: 'All Projects', icon: FolderIcon },
    { path: '/faculty/pending', label: 'Pending Approval', icon: ClockIcon },
    { path: '/faculty/analytics', label: 'Analytics', icon: ChartIcon }
  ];

  const adminLinks = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: DashboardIcon },
    { path: '/admin/users', label: 'Users', icon: UsersIcon },
    { path: '/admin/projects', label: 'Projects', icon: FolderIcon },
    { path: '/admin/analytics', label: 'Analytics', icon: ChartIcon }
  ];

  const getLinks = () => {
    if (user?.role === USER_ROLES.ADMIN) return adminLinks;
    if (user?.role === USER_ROLES.FACULTY) return facultyLinks;
    return studentLinks;
  };

  const links = getLinks();

  return (
    <aside className="w-72 bg-white/95 dark:bg-gray-800/95 backdrop-blur border-r border-gray-200 dark:border-gray-700 min-h-screen fixed left-0 top-0 pt-16">
      <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-700">
        <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">Navigation</p>
        <p className="mt-2 font-semibold text-gray-900 dark:text-white">Workspace Menu</p>
      </div>
      <nav className="p-4 space-y-1">
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          const Icon = link.icon;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`group flex items-center justify-between px-4 py-3 rounded-xl border transition-all ${isActive
                  ? 'bg-blue-900 text-white border-blue-500 shadow-md'
                  : 'border-transparent text-gray-700 dark:text-gray-300 hover:bg-blue-800/30 hover:border-blue-400/20'
                }`}
            >
              <div className="flex items-center space-x-3">

                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${isActive
                      ? 'bg-blue-800 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-500'
                    }`}
                >
                  <Icon className="w-5 h-5" />
                </span>

                <span className="font-medium">{link.label}</span>
              </div>

              <span
                className={`h-2 w-2 rounded-full transition-opacity ${isActive
                    ? 'bg-blue-400 opacity-100'
                    : 'bg-transparent opacity-0 group-hover:opacity-100 group-hover:bg-blue-400'
                  }`}
              />
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;

