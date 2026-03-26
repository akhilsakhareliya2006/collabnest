import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Sidebar from './Sidebar.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

const Layout = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      {user && <Sidebar />}
      <main className={user ? 'ml-72 pt-16 p-8' : 'pt-16 p-6'}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;

