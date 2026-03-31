import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import { MoonIcon, SunIcon } from '../common/Icons.jsx';

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 fixed top-0 left-0 right-0 z-50 h-16">
      <div className="px-4 h-full flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {user && (
            <button
              onClick={toggleSidebar}
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 focus:outline-none transition-colors"
              aria-label="Toggle sidebar"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          )}
          <Link to="/" className="flex items-center">
            <span className="text-2xl md:text-3xl text-blue-950/100 dark:text-blue-400 font-bold truncate">CollabNest</span>
          </Link>
        </div>

        <div className="flex items-center space-x-2 md:space-x-4">
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <SunIcon className="w-5 h-5 text-yellow-500" /> : <MoonIcon className="w-5 h-5 text-gray-700 dark:text-gray-200" />}
          </button>

          {user ? (
            <div className="flex items-center space-x-2 md:space-x-4">
              <Link to={user.role === 'student' ? '/student/profile' : (user.role === 'faculty' ? '/faculty/profile' : '/')} className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full overflow-hidden bg-slate-100 border border-gray-200">
                  {user.profileImage || user.avatar ? (
                    <img src={user.profileImage || user.avatar} alt="profile" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-sm font-bold text-slate-600">{user.name ? user.name.charAt(0) : 'U'}</div>
                  )}
                </div>
              </Link>

              <span className="hidden sm:block text-sm text-black-700 dark:text-gray-300 truncate max-w-[120px]">
                {user.name} ({user.role})
              </span>

              <button
                onClick={logout}
                className="text-sm bg-red-400 text-white px-3 py-1.5 md:px-4 md:py-2 rounded-lg hover:bg-red-700 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link to="/login" className="btn-secondary text-sm px-3 py-1.5">
                Login
              </Link>
              <Link to="/register" className="btn-primary text-sm px-3 py-1.5">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

