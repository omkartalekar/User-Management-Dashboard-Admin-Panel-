import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Users from '../Users/index';
import './styles.css';

function Dashboard({ onLogout, userEmail, initialPage = 'dashboard' }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState(initialPage);

  useEffect(() => {
    const path = location.pathname.substring(1);
    if (path && path !== 'dashboard') {
      setActiveMenu(path);
    } else {
      setActiveMenu('dashboard');
    }
  }, [location]);

  const handleMenuClick = (menu) => {
    setActiveMenu(menu);
    navigate(`/${menu}`);
  };

  const handleLogout = () => {
    toast.info('Logging out...', {
      position: "top-right",
      autoClose: 1000,
    });
    
    setTimeout(() => {
      onLogout();
      navigate('/login');
    }, 1000);
  };

  const renderContent = () => {
    switch (activeMenu) {
      case 'dashboard':
        return (
          <div className="content-section">
            <h2>Dashboard</h2>
            <p>Welcome to the dashboard!</p>
          </div>
        );
      case 'users':
        return <Users />;
      case 'reports':
        return (
          <div className="content-section">
            <h2>Reports</h2>
            <p>Reports section coming soon...</p>
          </div>
        );
      case 'settings':
        return (
          <div className="content-section">
            <h2>Settings</h2>
            <p>Settings section coming soon...</p>
          </div>
        );
      default:
        return (
          <div className="content-section">
            <h2>Dashboard</h2>
            <p>Welcome to the dashboard!</p>
          </div>
        );
    }
  };

  return (
    <div className="dashboard-container">
      <ToastContainer />
      <div className="sidebar">
        <div className="sidebar-header">
          <h3>Admin Panel</h3>
        </div>
        <ul className="menu">
          <li 
            className={activeMenu === 'dashboard' ? 'active' : ''}
            onClick={() => handleMenuClick('dashboard')}
          >
            Dashboard
          </li>
          <li 
            className={activeMenu === 'users' ? 'active' : ''}
            onClick={() => handleMenuClick('users')}
          >
            Users
          </li>
          <li 
            className={activeMenu === 'reports' ? 'active' : ''}
            onClick={() => handleMenuClick('reports')}
          >
            Reports
          </li>
          <li 
            className={activeMenu === 'settings' ? 'active' : ''}
            onClick={() => handleMenuClick('settings')}
          >
            Settings
          </li>
        </ul>
      </div>
      <div className="main-content">
        <div className="header">
          <h2>{activeMenu.charAt(0).toUpperCase() + activeMenu.slice(1)}</h2>
          <div className="user-info">
            <span>{userEmail}</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
        <div className="content">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
