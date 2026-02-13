import { useNavigate } from 'react-router-dom';
import { getUser, clearAuth } from '../utils/auth';

const Navbar = () => {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    clearAuth();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <h2 className="nav-logo">Compliance Portal</h2>
        <div className="nav-right">
          <span className="nav-user">
            {user?.name} ({user?.role})
          </span>
          <button onClick={handleLogout} className="btn btn-logout">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
