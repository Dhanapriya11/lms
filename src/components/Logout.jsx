import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase';

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const signOutUser = async () => {
      try {
        await auth.signOut();
        // Redirect to login page after successful logout
        navigate('/login');
      } catch (error) {
        console.error('Logout error:', error);
        // Even if there's an error, redirect to login page
        navigate('/login');
      }
    };

    signOutUser();
  }, [navigate]);

  return (
    <div className="logout-container">
      <div className="logout-card">
        <div className="logout-icon">
          <i className="fas fa-sign-out-alt"></i>
        </div>
        <h2>Logging Out</h2>
        <p>Please wait while we securely log you out...</p>
        <div className="logout-spinner"></div>
      </div>
    </div>
  );
};

export default Logout;