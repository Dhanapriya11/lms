import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ParentDashboard = ({ user }) => {
  const navigate = useNavigate();
  const [activeSidebarItem, setActiveSidebarItem] = useState('dashboard');
  const [notifications, setNotifications] = useState(2);

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-home' },
    { id: 'children', label: 'My Children', icon: 'fas fa-child' },
    { id: 'progress', label: 'Progress Reports', icon: 'fas fa-chart-bar' },
    { id: 'attendance', label: 'Attendance', icon: 'fas fa-calendar-check' },
    { id: 'grades', label: 'Grades', icon: 'fas fa-graduation-cap' },
    { id: 'communications', label: 'Communications', icon: 'fas fa-comments' },
    { id: 'schedule', label: 'Schedule', icon: 'fas fa-calendar' },
    { id: 'settings', label: 'Settings', icon: 'fas fa-cog' }
  ];

  const stats = [
    { id: 1, title: 'Total Children', value: '2', icon: 'fas fa-child', color: 'parents' },
    { id: 2, title: 'Avg. Grade', value: '85%', icon: 'fas fa-chart-line', color: 'activity' },
    { id: 3, title: 'Attendance', value: '96%', icon: 'fas fa-calendar-check', color: 'students' },
    { id: 4, title: 'New Messages', value: '1', icon: 'fas fa-envelope', color: 'teachers' }
  ];

  const children = [
    { 
      id: 1, 
      name: 'Alex Johnson', 
      grade: '10th Grade', 
      age: 15,
      avatar: 'https://ui-avatars.com/api/?name=Alex+Johnson&background=f59e0b&color=fff',
      progress: 82,
      attendance: 95,
      subjects: [
        { name: 'Mathematics', grade: 'A', progress: 85 },
        { name: 'Science', grade: 'B+', progress: 78 },
        { name: 'English', grade: 'A-', progress: 88 }
      ]
    },
    { 
      id: 2, 
      name: 'Taylor Johnson', 
      grade: '7th Grade', 
      age: 12,
      avatar: 'https://ui-avatars.com/api/?name=Taylor+Johnson&background=10b981&color=fff',
      progress: 76,
      attendance: 92,
      subjects: [
        { name: 'Mathematics', grade: 'B+', progress: 75 },
        { name: 'Science', grade: 'A-', progress: 82 },
        { name: 'History', grade: 'A', progress: 90 }
      ]
    }
  ];

  const activities = [
    { id: 1, title: 'Parent-Teacher Meeting', description: 'Scheduled for tomorrow at 3:00 PM', time: 'Tomorrow, 3:00 PM', icon: 'fas fa-chalkboard-teacher', type: 'info' },
    { id: 2, title: 'Science Fair', description: 'Annual science fair this Friday', time: 'This Friday', icon: 'fas fa-flask', type: 'success' },
    { id: 3, title: 'Payment Due', description: 'Tuition payment due by month end', time: 'Due: 30th', icon: 'fas fa-money-bill', type: 'warning' }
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
            <input type="text" placeholder="Search children, reports..." />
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
            <img src={user?.photoURL || "https://ui-avatars.com/api/?name=Parent&background=f97316&color=fff"} alt="Parent" />
            <span className="user-name">Parent</span>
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
            <h1>Parent Dashboard</h1>
            <div className="breadcrumb">
              <a href="#">Home</a> / <span>Dashboard</span>
            </div>
          </div>

          {/* Welcome Banner */}
          <div className="welcome-card">
            <h2>Welcome back, Parent!</h2>
            <p>You have {notifications} new notifications and 2 children registered.</p>
            <div className="dashboard-stats">
              <div className="stat-item">
                <i className="fas fa-chart-line"></i>
                <span>Family Average Grade: <strong>82%</strong></span>
              </div>
              <div className="stat-item">
                <i className="fas fa-calendar-check"></i>
                <span>Family Attendance: <strong>94%</strong></span>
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

          {/* Children Overview */}
          <div className="features-grid">
            {children.map((child) => (
              <div key={child.id} className="feature-card">
                <div className="feature-icon" style={{background: 'linear-gradient(135deg, #f97316, #fb923c)'}}>
                  <img src={child.avatar} alt={child.name} style={{width: '100%', height: '100%', borderRadius: '50%'}} />
                </div>
                <h3>{child.name}</h3>
                <p>{child.grade} • Age {child.age}</p>
                
                <div className="feature-progress">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{width: `${child.progress}%`, background: 'linear-gradient(135deg, #4361ee, #3a0ca3)'}}
                    ></div>
                  </div>
                  <span className="progress-text">Overall Progress: {child.progress}%</span>
                </div>
                
                <div className="feature-progress">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{width: `${child.attendance}%`, background: 'linear-gradient(135deg, #10b981, #059669)'}}
                    ></div>
                  </div>
                  <span className="progress-text">Attendance: {child.attendance}%</span>
                </div>
                
                <h4 style={{marginTop: '15px', marginBottom: '10px'}}>Subjects</h4>
                {child.subjects.map((subject, index) => (
                  <div key={index} style={{display: 'flex', justifyContent: 'space-between', marginBottom: '5px'}}>
                    <span>{subject.name}</span>
                    <span><strong>{subject.grade}</strong> ({subject.progress}%)</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="recent-activity">
            <div className="activity-header">
              <h2>Upcoming Events</h2>
              <button className="btn btn-outline">View Calendar</button>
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

export default ParentDashboard;