import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = ({ user }) => {
  const navigate = useNavigate();
  const [activeSidebarItem, setActiveSidebarItem] = useState('dashboard');
  const [notifications, setNotifications] = useState(6);

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-home' },
    { id: 'users', label: 'User Management', icon: 'fas fa-users' },
    { id: 'courses', label: 'Course Management', icon: 'fas fa-book' },
    { id: 'reports', label: 'Reports', icon: 'fas fa-chart-bar' },
    { id: 'settings', label: 'System Settings', icon: 'fas fa-cog' },
    { id: 'communications', label: 'Communications', icon: 'fas fa-comments' },
    { id: 'resources', label: 'Resources', icon: 'fas fa-folder' },
    { id: 'support', label: 'Support', icon: 'fas fa-question-circle' }
  ];

  const stats = [
    { id: 1, title: 'Total Users', value: '1,452', icon: 'fas fa-users', color: 'students', change: '+12%' },
    { id: 2, title: 'Active Courses', value: '86', icon: 'fas fa-book', color: 'teachers', change: '+5%' },
    { id: 3, title: 'Pending Requests', value: '24', icon: 'fas fa-tasks', color: 'parents', change: '-3%' },
    { id: 4, title: 'System Health', value: '98%', icon: 'fas fa-heartbeat', color: 'activity', change: '+2%' }
  ];

  const features = [
    { 
      id: 1, 
      title: 'User Management', 
      description: 'Manage students, teachers, and parent accounts',
      icon: 'fas fa-users',
      progress: 90,
      color: 'linear-gradient(135deg, #3b82f6, #60a5fa)'
    },
    { 
      id: 2, 
      title: 'Course Administration', 
      description: 'Create, update, and manage course content',
      icon: 'fas fa-book',
      progress: 75,
      color: 'linear-gradient(135deg, #10b981, #34d399)'
    },
    { 
      id: 3, 
      title: 'System Reports', 
      description: 'Generate and analyze system usage reports',
      icon: 'fas fa-chart-pie',
      progress: 85,
      color: 'linear-gradient(135deg, #f59e0b, #fbbf24)'
    },
    { 
      id: 4, 
      title: 'Communication Hub', 
      description: 'Send announcements and manage parent communications',
      icon: 'fas fa-bullhorn',
      progress: 70,
      color: 'linear-gradient(135deg, #8b5cf6, #a78bfa)'
    }
  ];

  const activities = [
    { id: 1, title: 'New User Registration', description: 'Parent account awaiting approval', time: '10 minutes ago', icon: 'fas fa-user-plus', type: 'info' },
    { id: 2, title: 'Course Update', description: 'Mathematics 101 syllabus updated', time: '1 hour ago', icon: 'fas fa-book', type: 'success' },
    { id: 3, title: 'System Maintenance', description: 'Scheduled maintenance this weekend', time: '3 hours ago', icon: 'fas fa-cog', type: 'warning' },
    { id: 4, title: 'Support Ticket', description: 'Teacher needs help with grading system', time: '5 hours ago', icon: 'fas fa-question-circle', type: 'primary' },
    { id: 5, title: 'Payment Received', description: 'Tuition payment from 3 families', time: 'Yesterday', icon: 'fas fa-money-bill', type: 'success' },
    { id: 6, title: 'Content Review', description: 'New chemistry resources need approval', time: 'Yesterday', icon: 'fas fa-file-alt', type: 'info' }
  ];

  const handleSidebarClick = (item) => {
    setActiveSidebarItem(item.id);
    // In a real app, this would load the appropriate section
    console.log(`Loading ${item.label} section...`);
  };

  const handleNotificationClick = () => {
    // In a real app, this would show notifications
    alert('Notifications would appear here');
    setNotifications(0);
  };

  const handleLogout = () => {
    // In a real app, this would log the user out
    navigate('/logout');
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <div className="logo">
            <h1>School LMS</h1>
          </div>
          <div className="search-bar">
            <i className="fas fa-search"></i>
            <input type="text" placeholder="Search users, courses, reports..." />
          </div>
        </div>
        <div className="header-right">
          <button className="notification-btn" onClick={handleNotificationClick}>
            <i className="fas fa-bell"></i>
            {notifications > 0 && (
              <span className="notification-badge">{notifications}</span>
            )}
          </button>
          <div className="user-profile" onClick={handleLogout}>
            <img src={user?.photoURL || "https://ui-avatars.com/api/?name=Admin&background=f97316&color=fff"} alt="Admin" />
            <span className="user-name">Admin</span>
            <i className="fas fa-sign-out-alt"></i>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="dashboard-main">
        {/* Sidebar */}
        <aside className="sidebar">
          <nav className="sidebar-nav">
            <ul>
              {sidebarItems.map((item) => (
                <li 
                  key={item.id} 
                  className={activeSidebarItem === item.id ? 'active' : ''}
                  onClick={() => handleSidebarClick(item)}
                >
                  <a href="#">
                    <i className={item.icon}></i> <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Dashboard Content */}
        <main className="dashboard-content">
          <div className="content-header">
            <h1>Admin Dashboard</h1>
            <div className="breadcrumb">
              <a href="#">Home</a> / <span>Dashboard</span>
            </div>
          </div>

          {/* Welcome Banner */}
          <div className="welcome-card">
            <h2>Welcome back, Admin!</h2>
            <p>You have {notifications} new notifications and 24 pending requests to review.</p>
            <div className="dashboard-stats">
              <div className="stat-item">
                <i className="fas fa-server"></i>
                <span>System Status: <strong>Operational</strong></span>
              </div>
              <div className="stat-item">
                <i className="fas fa-tachometer-alt"></i>
                <span>Performance: <strong>Excellent</strong></span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="stats-grid">
            {stats.map((stat) => (
              <div key={stat.id} className="stat-card">
                <div className={`stat-icon ${stat.color}`}>
                  <i className={stat.icon}></i>
                </div>
                <div className="stat-info">
                  <h3>{stat.value}</h3>
                  <p>{stat.title}</p>
                </div>
                <div className="stat-trend positive">
                  <i className="fas fa-arrow-up"></i>
                  <span>{stat.change}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Features Grid */}
          <div className="features-grid">
            {features.map((feature) => (
              <div key={feature.id} className="feature-card">
                <div className="feature-icon" style={{background: feature.color}}>
                  <i className={feature.icon}></i>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <div className="feature-progress">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{width: `${feature.progress}%`, background: feature.color}}
                    ></div>
                  </div>
                  <span className="progress-text">{feature.progress}% Complete</span>
                </div>
                <button className="btn btn-outline">Manage</button>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="recent-activity">
            <div className="activity-header">
              <h2>Recent Activity</h2>
              <button className="btn btn-outline">View All</button>
            </div>
            <div className="activity-list">
              {activities.map((activity) => (
                <div key={activity.id} className={`activity-item activity-${activity.type}`}>
                  <div className="activity-icon">
                    <i className={activity.icon}></i>
                  </div>
                  <div className="activity-content">
                    <h4>{activity.title}</h4>
                    <p>{activity.description}</p>
                    <span className="activity-time">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="dashboard-footer">
        <div className="footer-left">
          <p>&copy; 2025 School LMS. All rights reserved.</p>
        </div>
        <div className="footer-right">
          <p>Version 1.0.0</p>
          <p>System Status: <span className="status-online">Online</span></p>
        </div>
      </footer>
    </div>
  );
};

export default AdminDashboard;