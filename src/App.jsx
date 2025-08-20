import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import SuperAdminDashboard from './components/SuperAdminDashboard';
import StudentDashboard from './components/StudentDashboard';
import ParentDashboard from './components/ParentDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import AdminDashboard from './components/AdminDashboard';
import Logout from './components/Logout';
import { auth, db } from './firebase';
import { doc, getDoc } from 'firebase/firestore';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      setUser(user);
      
      if (user) {
        try {
          // Fetch user role from Firestore
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            const userData = userDoc.data();
            setUserRole(userData.role || 'student');
          } else {
            setUserRole('student'); // Default role
          }
        } catch (error) {
          console.error('Error fetching user role:', error);
          setUserRole('student'); // Default role
        }
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  // Function to render the appropriate dashboard based on role
  const renderDashboard = () => {
    if (!user) {
      return <Navigate to="/login" />;
    }
    
    switch (userRole) {
      case 'superadmin':
        return <SuperAdminDashboard user={user} />;
      case 'admin':
        return <AdminDashboard user={user} />;
      case 'teacher':
        return <TeacherDashboard user={user} />;
      case 'parent':
        return <ParentDashboard user={user} />;
      case 'student':
      default:
        return <StudentDashboard user={user} />;
    }
  };

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Login />} />
          <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
          <Route path="/dashboard" element={user ? renderDashboard() : <Navigate to="/login" />} />
          <Route path="/student" element={user ? <StudentDashboard user={user} /> : <Navigate to="/login" />} />
          <Route path="/parent" element={user ? <ParentDashboard user={user} /> : <Navigate to="/login" />} />
          <Route path="/teacher" element={user ? <TeacherDashboard user={user} /> : <Navigate to="/login" />} />
          <Route path="/admin" element={user ? <AdminDashboard user={user} /> : <Navigate to="/login" />} />
          <Route path="/superadmin" element={user ? <SuperAdminDashboard user={user} /> : <Navigate to="/login" />} />
          <Route path="/logout" element={<Logout />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;