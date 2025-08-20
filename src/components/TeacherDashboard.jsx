import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TeacherDashboard = ({ user }) => {
  const navigate = useNavigate();
  const [activeSidebarItem, setActiveSidebarItem] = useState('dashboard');
  const [notifications, setNotifications] = useState(4);

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-home' },
    { id: 'courses', label: 'My Courses', icon: 'fas fa-book' },
    { id: 'assignments', label: 'Assignments', icon: 'fas fa-tasks' },
    { id: 'students', label: 'My Students', icon: 'fas fa-user-graduate' },
    { id: 'grades', label: 'Gradebook', icon: 'fas fa-chart-line' },
    { id: 'schedule', label: 'Class Schedule', icon: 'fas fa-calendar' },
    { id: 'resources', label: 'Resources', icon: 'fas fa-folder' },
    { id: 'messages', label: 'Messages', icon: 'fas fa-comments' },
    { id: 'settings', label: 'Settings', icon: 'fas fa-cog' }
  ];

  const stats = [
    { id: 1, title: 'Total Classes', value: '4', icon: 'fas fa-chalkboard-teacher', color: 'teachers' },
    { id: 2, title: 'Students', value: '120', icon: 'fas fa-user-graduate', color: 'students' },
    { id: 3, title: 'Pending Grades', value: '8', icon: 'fas fa-file-alt', color: 'activity' },
    { id: 4, title: 'New Messages', value: '3', icon: 'fas fa-envelope', color: 'parents' }
  ];

  const courses = [
    { id: 1, title: 'Mathematics 101', students: 30, progress: 75, color: '#4361ee' },
    { id: 2, title: 'Physics Advanced', students: 25, progress: 60, color: '#3a0ca3' },
    { id: 3, title: 'Chemistry Lab', students: 35, progress: 85, color: '#4cc9f0' },
    { id: 4, title: 'Calculus II', students: 30, progress: 70, color: '#f72585' }
  ];

  const activities = [
    { id: 1, title: 'Assignment Due', description: 'Math homework submissions due today', time: 'Due: 11:59 PM', icon: 'fas fa-file-alt', type: 'warning' },
    { id: 2, title: 'Parent Meeting', description: 'Schedule meeting with Alex Johnson\'s parents', time: 'Tomorrow, 2:00 PM', icon: 'fas fa-chalkboard-teacher', type: 'info' },
    { id: 3, title: 'Grade Update', description: 'Chemistry lab reports graded', time: '3 hours ago', icon: 'fas fa-chart-line', type: 'success' },
    { id: 4, title: 'New Resource', description: 'Added new physics simulation tool', time: 'Yesterday', icon: 'fas fa-folder', type: 'primary' }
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
            <input type="text" placeholder="Search courses, students..." />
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
            <img src={user?.photoURL || "https://ui-avatars.com/api/?name=Teacher&background=8b5cf6&color=fff"} alt="Teacher" />
            <span className="user-name">Teacher</span>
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
            <h1>Teacher Dashboard</h1>
            <div className="breadcrumb">
              <a href="#">Home</a> / <span>Dashboard</span>
            </div>
          </div>

          {/* Welcome Banner */}
          <div className="welcome-card">
            <h2>Welcome back, Teacher!</h2>
            <p>You have {notifications} new notifications and 8 assignments to grade.</p>
            <div className="dashboard-stats">
              <div className="stat-item">
                <i className="fas fa-chalkboard-teacher"></i>
                <span>Classes Today: <strong>3</strong></span>
              </div>
              <div className="stat-item">
                <i className="fas fa-chart-line"></i>
                <span>Student Average: <strong>82%</strong></span>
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

          {/* Courses Section */}
          <div className="features-grid">
            {courses.map((course) => (
              <div key={course.id} className="feature-card">
                <div className="feature-icon" style={{background: `linear-gradient(135deg, ${course.color}, ${course.color}dd)`}}>
                  <i className="fas fa-book"></i>
                </div>
                <h3>{course.title}</h3>
                <p>{course.students} Students Enrolled</p>
                
                <div className="feature-progress">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{width: `${course.progress}%`, background: `linear-gradient(135deg, ${course.color}, ${course.color}dd)`}}
                    ></div>
                  </div>
                  <span className="progress-text">Course Progress: {course.progress}%</span>
                </div>
                
                <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '15px'}}>
                  <button className="btn btn-outline">View Class</button>
                  <button className="btn btn-primary">Grade Assignments</button>
                </div>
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

export default TeacherDashboard;