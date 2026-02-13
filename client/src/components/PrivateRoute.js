import { Navigate } from 'react-router-dom';
import { isAuthenticated, getUser } from '../utils/auth';

const PrivateRoute = ({ children, roles }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" />;
  }

  const user = getUser();
  
  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default PrivateRoute;
