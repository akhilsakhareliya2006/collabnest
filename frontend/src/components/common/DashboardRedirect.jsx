import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { USER_ROLES } from '../../utils/constants.js';

const DashboardRedirect = () => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  switch (user.role) {
    case USER_ROLES.ADMIN:
      return <Navigate to="/admin/dashboard" replace />;
    case USER_ROLES.FACULTY:
      return <Navigate to="/faculty/dashboard" replace />;
    case USER_ROLES.STUDENT:
    default:
      return <Navigate to="/student/dashboard" replace />;
  }
};

export default DashboardRedirect;

