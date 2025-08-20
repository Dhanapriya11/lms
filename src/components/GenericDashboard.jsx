import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const GenericDashboard = ({ user }) => {
  const navigate = useNavigate();
  const [activeSidebarItem, setActiveSidebarItem] = useState('dashboard');
  const [notifications, setNotifications] = useState(3);

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-home' },
    { id: 'courses', label: 'My Courses', icon: 'fas fa-book' },
    { id: 'schedule', label: 'Schedule', icon: 'fas fa-calendar' },
    { id: 'assignments', label: 'Assignments', icon: 'fas fa-tasks' },
    { id: 'grades', label: 'Grades', icon: 'fas fa-chart-line' },
    { id: 'messages', label: 'Messages', icon: 'fas fa-comments' },
    { id: 'settings', label: 'Settings', icon: 'fas fa-cog' }
  ];

  const stats = [
    { id: 1, title: 'Pending Assignments', value: '3', icon: 'fas fa-tasks', color: 'students' },
    { id: 2, title: 'Upcoming Events', value: '5', icon: 'fas fa-calendar-check', color: 'teachers' },
    { id: 3, title: 'New Messages', value: '2', icon: 'fas fa-envelope', color: 'parents' },
    { id: 4, title: 'Course Progress', value: '85%', icon: 'fas fa-chart-line', color: 'activity' }
  ];

  const activities = [
    { id: 1, title: 'Math Assignment Graded', description: 'Your Math assignment has been graded - Score: 92%', time: '2 hours ago', icon: 'fas fa-file-upload', type: 'success' },
    { id: 2, title: 'New Course Material', description: 'Physics chapter 5 notes uploaded', time: '1 day ago', icon: 'fas fa-calendar-plus', type: 'info' },
    { id: 3, title: 'New Message', description: 'Teacher Smith sent you a message', time: '2 days ago', icon: 'fas fa-comment-dots', type: 'primary' }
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
            <input type="text" placeholder="Search courses, assignments..." />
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
            <img src={user?.photoURL || "https://ui-avatars.com/api/?name=User&background=4361ee&color=fff"} alt="User" />
            <span className="user-name">User</span>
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
            <h1>Dashboard</h1>
            <div className="breadcrumb">
              <a href="#">Home</a> / <span>Dashboard</span>
            </div>
          </div>

          {/* Welcome Banner */}
          <div className="welcome-card">
            <h2>Welcome back, User!</h2>
            <p>You have {notifications} new notifications and 3 assignments due this week.</p>
            <div className="dashboard-stats">
              <div className="stat-item">
                <i className="fas fa-chart-line"></i>
                <span>Your Progress: <strong>85%</strong></span>
              </div>
              <div className="stat-item">
                <i className="fas fa-trophy"></i>
                <span>Points: <strong>1,250</strong></span>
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
              </div>
            ))}
          </div>

          {/* Progress Section */}
          <div className="chart-container">
            <div className="chart-header">
              <h2>Learning Progress</h2>
            </div>
            <div className="progress-overview">
              <div className="progress-item">
                <h3>Mathematics</h3>
                <div className="progress-bar">
                  <div className="progress-fill" style={{width: '75%', background: 'linear-gradient(135deg, #4361ee, #3a0ca3)'}}></div>
                </div>
                <span className="progress-text">75% Complete</span>
              </div>
              <div className="progress-item">
                <h3>Physics</h3>
                <div className="progress-bar">
                  <div className="progress-fill" style={{width: '60%', background: 'linear-gradient(135deg, #f72585, #b5179e)'}}></div>
                </div>
                <span className="progress-text">60% Complete</span>
              </div>
              <div className="progress-item">
                <h3>Chemistry</h3>
                <div className="progress-bar">
                  <div className="progress-fill" style={{width: '90%', background: 'linear-gradient(135deg, #4cc9f0, #4895ef)'}}></div>
                </div>
                <span className="progress-text">90% Complete</span>
              </div>
            </div>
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

export default GenericDashboard;