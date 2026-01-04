import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UserPlus, 
  CreditCard, 
  Send, 
  Lock, 
  LogOut,
  Landmark
} from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const NavLink = ({ to, icon: Icon, children }) => (
    <li className="nav-item">
      <Link 
        className={`nav-link d-flex align-items-center ${isActive(to) ? 'active' : ''}`} 
        to={to}
      >
        <Icon size={18} className="me-2" />
        {children}
      </Link>
    </li>
  );

  return (
    <nav className="navbar navbar-expand-lg navbar-dark shadow-sm modern-navbar">
      <div className="container-fluid px-4">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <div className="brand-icon me-2">
            <Landmark size={24} />
          </div>
          <span className="fw-bold">Majd & Leila Bank</span>
        </Link>
        
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {user?.role === 'AGENT_GUICHET' && (
              <>
                <NavLink to="/agent/dashboard" icon={LayoutDashboard}>
                  Tableau de bord
                </NavLink>
                <NavLink to="/agent/create-client" icon={UserPlus}>
                  Nouveau client
                </NavLink>
                <NavLink to="/agent/create-account" icon={CreditCard}>
                  Nouveau compte
                </NavLink>
              </>
            )}
            {user?.role === 'CLIENT' && (
              <>
                <NavLink to="/client/dashboard" icon={LayoutDashboard}>
                  Tableau de bord
                </NavLink>
                <NavLink to="/client/transfer" icon={Send}>
                  Virement
                </NavLink>
              </>
            )}
            
            <li className="nav-item mx-lg-2">
              <div className="navbar-divider"></div>
            </li>
            
            <NavLink to="/change-password" icon={Lock}>
              Sécurité
            </NavLink>
            
            <li className="nav-item ms-lg-2">
              <button 
                className="btn btn-outline-light btn-sm d-flex align-items-center logout-btn"
                onClick={handleLogout}
              >
                <LogOut size={16} className="me-2" />
                Déconnexion
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

