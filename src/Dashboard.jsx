import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Users from './Users';
import './Dashboard.css';

function Dashboard({ onLogout, userEmail, initialPage = 'dashboard' }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState(initialPage);

  useEffect(() => {
    const path = location.pathname.replace('/', '') || 'dashboard';
    setActiveMenu(path);
  }, [location]);

  const handleMenuClick = (menu) => {
    setActiveMenu(menu);
    navigate(`/${menu}`);
  };

  const handleLogout = () => {
    toast.success('Logout successful!', {
      position: "top-right",
      autoClose: 2000,
    });
    setTimeout(() => {
      onLogout();
      navigate('/login');
    }, 500);
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>Admin Panel</h2>
        </div>
        <nav className="sidebar-menu">
          <div 
            className={activeMenu === 'dashboard' ? 'menu-item active' : 'menu-item'}
            onClick={() => handleMenuClick('dashboard')}
          >
            Dashboard
          </div>
          <div 
            className={activeMenu === 'users' ? 'menu-item active' : 'menu-item'}
            onClick={() => handleMenuClick('users')}
          >
            Users
          </div>
          <div 
            className={activeMenu === 'reports' ? 'menu-item active' : 'menu-item'}
            onClick={() => handleMenuClick('reports')}
          >
            Reports
          </div>
          <div 
            className={activeMenu === 'settings' ? 'menu-item active' : 'menu-item'}
            onClick={() => handleMenuClick('settings')}
          >
            Settings
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <div className="header">
          <h1>{activeMenu.charAt(0).toUpperCase() + activeMenu.slice(1)}</h1>
          <div className="header-right">
            <span className="user-name">{userEmail}</span>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </div>

        {/* Content Area */}
        <div className="content">
          {activeMenu === 'dashboard' && (
            <div>
              <h2>Welcome to Dashboard</h2>
              <p>Select a menu item from the sidebar to get started.</p>
            </div>
          )}
          {activeMenu === 'users' && <Users />}
          {activeMenu === 'reports' && (
            <div>
              <h2>Reports</h2>
              <p>Reports coming soon...</p>
            </div>
          )}
          {activeMenu === 'settings' && (
            <div>
              <h2>Settings</h2>
              <p>Settings coming soon...</p>
            </div>
          )}
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}

export default Dashboard;
