import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider 
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';

const Login = () => {
  const [selectedRole, setSelectedRole] = useState('student');
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const roles = [
    { id: 'student', name: 'Student', icon: '🎓', color: 'linear-gradient(135deg, #3b82f6, #60a5fa)', description: 'Learn and grow with interactive courses' },
    { id: 'parent', name: 'Parent', icon: '👨‍👩‍👧‍👦', color: 'linear-gradient(135deg, #10b981, #34d399)', description: 'Track your child\'s progress' },
    { id: 'teacher', name: 'Teacher', icon: '👩‍🏫', color: 'linear-gradient(135deg, #f59e0b, #fbbf24)', description: 'Create and manage courses' },
    { id: 'admin', name: 'Admin', icon: '👨‍💼', color: 'linear-gradient(135deg, #f97316, #fb923c)', description: 'Manage school operations' },
    { id: 'superadmin', name: 'Super Admin', icon: '🦸', color: 'linear-gradient(135deg, #8b5cf6, #a78bfa)', description: 'Full system control' }
  ];

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const toggleForm = (formType) => {
    setIsLogin(formType === 'login');
    setMessage({ text: '', type: '' });
  };

  const togglePasswordVisibility = (field) => {
    if (field === 'password') {
      setShowPassword(!showPassword);
    } else {
      setShowConfirmPassword(!showConfirmPassword);
    }
  };

  const redirectToDashboard = (role) => {
    switch (role) {
      case 'student':
        navigate('/student');
        break;
      case 'parent':
        navigate('/parent');
        break;
      case 'teacher':
        navigate('/teacher');
        break;
      case 'admin':
        navigate('/admin');
        break;
      case 'superadmin':
        navigate('/superadmin');
        break;
      default:
        navigate('/dashboard');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!selectedRole) {
      setMessage({ text: 'Please select a role first', type: 'error' });
      return;
    }

    setLoading(true);
    
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      
      const user = userCredential.user;
      
      // Update last login in Firestore
      await setDoc(doc(db, 'users', user.uid), {
        role: selectedRole,
        lastLogin: new Date()
      }, { merge: true });
      
      // Redirect to appropriate dashboard
      redirectToDashboard(selectedRole);
    } catch (error) {
      setMessage({ text: error.message, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    
    if (!selectedRole) {
      setMessage({ text: 'Please select a role first', type: 'error' });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage({ text: 'Passwords do not match', type: 'error' });
      return;
    }

    setLoading(true);
    
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      
      const user = userCredential.user;
      
      // Create user profile in Firestore
      await setDoc(doc(db, 'users', user.uid), {
        name: formData.name,
        email: formData.email,
        role: selectedRole,
        createdAt: new Date(),
        lastLogin: new Date()
      });
      
      setMessage({ text: 'Account created successfully!', type: 'success' });
      
      // Redirect to appropriate dashboard
      redirectToDashboard(selectedRole);
    } catch (error) {
      setMessage({ text: error.message, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    if (!selectedRole) {
      setMessage({ text: 'Please select a role first', type: 'error' });
      return;
    }

    setLoading(true);
    
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Check if user exists in our database
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      
      let userRole = selectedRole;
      
      if (!userDoc.exists()) {
        // Create user profile for new Google user
        await setDoc(doc(db, 'users', user.uid), {
          name: user.displayName,
          email: user.email,
          role: selectedRole, // Use selected role or default to student
          photoURL: user.photoURL,
          createdAt: new Date(),
          lastLogin: new Date()
        });
      } else {
        // Update last login for existing user
        await setDoc(doc(db, 'users', user.uid), {
          lastLogin: new Date()
        }, { merge: true });
        
        // Get user's role from database
        const userData = userDoc.data();
        userRole = userData.role || selectedRole;
      }
      
      // Redirect to appropriate dashboard
      redirectToDashboard(userRole);
    } catch (error) {
      setMessage({ text: error.message, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-header">
        <div className="logo-container">
          <div className="logo-icon">🏫</div>
          <h1 className="logo">School LMS</h1>
        </div>
        <p className="tagline">Learning Management System</p>
      </div>

      {/* Role Selection at the Top */}
      <div className="role-selection-top">
        <h2 className="section-title">Select Your Role</h2>
        <div className="role-grid">
          {roles.map((role) => (
            <div 
              key={role.id}
              className={`role-card ${role.id} ${selectedRole === role.id ? 'selected' : ''}`}
              onClick={() => handleRoleSelect(role.id)}
              style={{background: `linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,0.7)), ${role.color}`}}
            >
              <div className="role-icon" style={{background: role.color}}>
                {role.icon}
              </div>
              <h3>{role.name}</h3>
            </div>
          ))}
        </div>
      </div>

      <div className="login-content-single">
        <div className="auth-form">
          <div className="form-toggle">
            <button 
              id="loginToggle" 
              className={`toggle-btn ${isLogin ? 'active' : ''}`}
              onClick={() => toggleForm('login')}
            >
              Login
            </button>
            <button 
              id="signupToggle" 
              className={`toggle-btn ${!isLogin ? 'active' : ''}`}
              onClick={() => toggleForm('signup')}
            >
              Sign Up
            </button>
          </div>

          <div id="loginForm" className={`auth-section ${isLogin ? 'active' : ''}`}>
            <form onSubmit={handleLogin}>
              <div className="input-group">
                <label htmlFor="loginEmail">Email</label>
                <div className="input-wrapper">
                  <i className="fas fa-envelope input-icon"></i>
                  <input 
                    type="email" 
                    id="loginEmail" 
                    name="email"
                    placeholder="Enter your email" 
                    required 
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="input-group">
                <label htmlFor="loginPassword">Password</label>
                <div className="input-wrapper password-container">
                  <i className="fas fa-lock input-icon"></i>
                  <input 
                    type={showPassword ? "text" : "password"}
                    id="loginPassword" 
                    name="password"
                    placeholder="Enter your password" 
                    required 
                    value={formData.password}
                    onChange={handleInputChange}
                  />
                  <span 
                    className="toggle-password" 
                    onClick={() => togglePasswordVisibility('password')}
                  >
                    <i className={showPassword ? "fas fa-eye-slash" : "fas fa-eye"}></i>
                  </span>
                </div>
              </div>
              <div className="form-options">
                <a href="#" className="forgot-password">Forgot Password?</a>
              </div>
              <button 
                type="submit" 
                className="auth-button"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Logging in...
                  </>
                ) : (
                  `Login as ${roles.find(r => r.id === selectedRole)?.name}`
                )}
              </button>
            </form>
          </div>

          <div id="signupForm" className={`auth-section ${!isLogin ? 'active' : ''}`}>
            <form onSubmit={handleSignup}>
              <div className="input-group">
                <label htmlFor="signupName">Full Name</label>
                <div className="input-wrapper">
                  <i className="fas fa-user input-icon"></i>
                  <input 
                    type="text" 
                    id="signupName" 
                    name="name"
                    placeholder="Enter your full name" 
                    required 
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="input-group">
                <label htmlFor="signupEmail">Email</label>
                <div className="input-wrapper">
                  <i className="fas fa-envelope input-icon"></i>
                  <input 
                    type="email" 
                    id="signupEmail" 
                    name="email"
                    placeholder="Enter your email" 
                    required 
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="input-group">
                <label htmlFor="signupPassword">Password</label>
                <div className="input-wrapper password-container">
                  <i className="fas fa-lock input-icon"></i>
                  <input 
                    type={showPassword ? "text" : "password"}
                    id="signupPassword" 
                    name="password"
                    placeholder="Create a password" 
                    required 
                    value={formData.password}
                    onChange={handleInputChange}
                  />
                  <span 
                    className="toggle-password" 
                    onClick={() => togglePasswordVisibility('password')}
                  >
                    <i className={showPassword ? "fas fa-eye-slash" : "fas fa-eye"}></i>
                  </span>
                </div>
                <div className="password-strength">
                  <div className="strength-bar">
                    <div className={`strength-fill ${formData.password.length > 8 ? 'strong' : formData.password.length > 5 ? 'medium' : ''}`}></div>
                  </div>
                  <span className="strength-text">
                    {formData.password.length === 0 ? 'Password strength' : 
                     formData.password.length < 6 ? 'Weak' : 
                     formData.password.length < 9 ? 'Medium' : 'Strong'}
                  </span>
                </div>
              </div>
              <div className="input-group">
                <label htmlFor="signupConfirmPassword">Confirm Password</label>
                <div className="input-wrapper password-container">
                  <i className="fas fa-lock input-icon"></i>
                  <input 
                    type={showConfirmPassword ? "text" : "password"}
                    id="signupConfirmPassword" 
                    name="confirmPassword"
                    placeholder="Confirm your password" 
                    required 
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                  />
                  <span 
                    className="toggle-password" 
                    onClick={() => togglePasswordVisibility('confirmPassword')}
                  >
                    <i className={showConfirmPassword ? "fas fa-eye-slash" : "fas fa-eye"}></i>
                  </span>
                </div>
              </div>
              <div className="form-options">
                <label className="checkbox-label">
                  <input type="checkbox" id="termsCheckbox" required />
                  <span>I agree to the <a href="#">Terms and Conditions</a></span>
                </label>
              </div>
              <button 
                type="submit" 
                className="auth-button"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Creating account...
                  </>
                ) : (
                  `Sign Up as ${roles.find(r => r.id === selectedRole)?.name}`
                )}
              </button>
            </form>
          </div>

          <div className="divider">
            <span>or</span>
          </div>

          <button 
            id="googleAuthButton" 
            className="google-auth-button"
            onClick={handleGoogleAuth}
            disabled={loading}
          >
            {loading ? (
              <span className="spinner"></span>
            ) : (
              <>
                <i className="fab fa-google"></i>
                Continue with Google
              </>
            )}
          </button>

          <div className="form-footer">
            {message.text && (
              <p id="formMessage" className={message.type}>
                {message.text}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="login-footer">
        <p>&copy; 2025 School LMS. All rights reserved.</p>
        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Help Center</a>
        </div>
      </div>
    </div>
  );
};

export default Login;