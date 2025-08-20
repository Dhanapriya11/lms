import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SuperAdminDashboard = ({ user }) => {
  const navigate = useNavigate();
  const [activeSidebarItem, setActiveSidebarItem] = useState('dashboard');
  const [notifications, setNotifications] = useState(5);

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-home' },
    { id: 'roles', label: 'Role Management', icon: 'fas fa-user-shield' },
    { id: 'analytics', label: 'Analytics & Reports', icon: 'fas fa-chart-bar' },
    { id: 'content', label: 'Content Moderation', icon: 'fas fa-file-alt' },
    { id: 'calendar', label: 'Calendar Events', icon: 'fas fa-calendar-alt' },
    { id: 'communications', label: 'Communications', icon: 'fas fa-comments' },
    { id: 'opportunities', label: 'Opportunities', icon: 'fas fa-graduation-cap' },
    { id: 'security', label: 'Security Settings', icon: 'fas fa-shield-alt' },
    { id: 'settings', label: 'System Settings', icon: 'fas fa-cog' }
  ];

  const stats = [
    { id: 1, title: 'Total Students', value: '1,240', icon: 'fas fa-user-graduate', color: 'students', change: '+12%' },
    { id: 2, title: 'Active Teachers', value: '86', icon: 'fas fa-chalkboard-teacher', color: 'teachers', change: '+5%' },
    { id: 3, title: 'Parent Accounts', value: '980', icon: 'fas fa-users', color: 'parents', change: '+8%' },
    { id: 4, title: 'Platform Activity', value: '92%', icon: 'fas fa-chart-line', color: 'activity', change: '+3%' }
  ];

  const features = [
    { 
      id: 1, 
      title: 'Role & Access Management', 
      description: 'Create and manage roles with precise permissions and scope',
      icon: 'fas fa-user-shield',
      progress: 95,
      color: 'linear-gradient(135deg, #3b82f6, #60a5fa)'
    },
    { 
      id: 2, 
      title: 'Student Lifecycle Automation', 
      description: 'Handle admissions, promotions, transfers, and graduations',
      icon: 'fas fa-sync-alt',
      progress: 80,
      color: 'linear-gradient(135deg, #10b981, #34d399)'
    },
    { 
      id: 3, 
      title: 'Performance Analytics', 
      description: 'Monitor student progress and teacher activity with visual reports',
      icon: 'fas fa-chart-pie',
      progress: 75,
      color: 'linear-gradient(135deg, #f59e0b, #fbbf24)'
    },
    { 
      id: 4, 
      title: 'AI Risk Prediction', 
      description: 'Identify students at academic risk using AI models',
      icon: 'fas fa-brain',
      progress: 60,
      color: 'linear-gradient(135deg, #8b5cf6, #a78bfa)'
    },
    { 
      id: 5, 
      title: 'Assignment Automation', 
      description: 'Auto-generate quizzes and performance-based report remarks',
      icon: 'fas fa-robot',
      progress: 70,
      color: 'linear-gradient(135deg, #ec4899, #f472b6)'
    },
    { 
      id: 6, 
      title: 'Content Quality Control', 
      description: 'Review and control educational content for policy compliance',
      icon: 'fas fa-file-check',
      progress: 85,
      color: 'linear-gradient(135deg, #06b6d4, #38bdf8)'
    }
  ];

  const activities = [
    { id: 1, title: 'New Role Created', description: 'Principal role with updated permissions', time: '2 hours ago', icon: 'fas fa-user-shield', type: 'success' },
    { id: 2, title: 'Content Moderated', description: '3 new course materials reviewed and approved', time: '5 hours ago', icon: 'fas fa-file-alt', type: 'info' },
    { id: 3, title: 'System Backup Completed', description: 'Daily backup successfully completed', time: '1 day ago', icon: 'fas fa-database', type: 'primary' },
    { id: 4, title: 'Security Update', description: 'New security protocols implemented', time: '2 days ago', icon: 'fas fa-shield-alt', type: 'warning' }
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
            <input type="text" placeholder="Search roles, users, content..." />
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
            <img src={user?.photoURL || "https://ui-avatars.com/api/?name=Super+Admin&background=4361ee&color=fff"} alt="Super Admin" />
            <span className="user-name">Super Admin</span>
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
            <h1>Super Admin Dashboard</h1>
            <div className="breadcrumb">
              <a href="#">Home</a> / <span>Dashboard</span>
            </div>
          </div>

          {/* Welcome Banner */}
          <div className="welcome-card">
            <h2>Welcome back, Super Admin!</h2>
            <p>You have {notifications} new notifications and 12 pending moderation requests.</p>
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

export default SuperAdminDashboard;