import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import Loading from '../components/common/Loading.jsx';

const Home = () => {
  const { user, loading } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();

  if (loading) {
    return <Loading />;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800">
      {/* Simple Navbar for Home page */}
      <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 fixed top-0 left-0 right-0 z-50 h-16">
        <div className="px-4 h-full flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary-600">CollabNest</span>
          </Link>
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <Link to="/login" className="btn-secondary text-sm">
              Login
            </Link>
            <Link to="/register" className="btn-primary text-sm">
              Register
            </Link>
          </div>
        </div>
      </nav>
      
      <div className="min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Welcome to CollabNest
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Your platform for internship and project collaboration
        </p>
        <div className="flex justify-center space-x-4">
          <Link to="/login" className="btn-primary text-lg px-8 py-3">
            Get Started
          </Link>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card">
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-xl font-semibold mb-2">Team Collaboration</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Work together on projects with real-time chat and milestone tracking
            </p>
          </div>
          <div className="card">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Project Management</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Create, manage, and track your projects with ease
            </p>
          </div>
          <div className="card">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold mb-2">Skill Matching</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Find projects that match your skills automatically
            </p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Home;

