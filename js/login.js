// DOM Elements
const roleCards = document.querySelectorAll('.role-card');
const loginForm = document.getElementById('loginFormElement');
const signupForm = document.getElementById('signupFormElement');
const loginToggle = document.getElementById('loginToggle');
const signupToggle = document.getElementById('signupToggle');
const googleAuthButton = document.getElementById('googleAuthButton');
const toggleLoginPassword = document.getElementById('toggleLoginPassword');
const toggleSignupPassword = document.getElementById('toggleSignupPassword');
const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
const formMessage = document.getElementById('formMessage');

// State
let selectedRole = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    setupPasswordToggles();
});

// Set up event listeners
function setupEventListeners() {
    // Role selection
    roleCards.forEach(card => {
        card.addEventListener('click', () => selectRole(card));
    });

    // Form toggle
    loginToggle.addEventListener('click', () => toggleForm('login'));
    signupToggle.addEventListener('click', () => toggleForm('signup'));

    // Forms submission
    loginForm.addEventListener('submit', handleLogin);
    signupForm.addEventListener('submit', handleSignup);

    // Google authentication
    googleAuthButton.addEventListener('click', handleGoogleAuth);

    // Password visibility toggles
    toggleLoginPassword.addEventListener('click', () => togglePasswordVisibility('loginPassword'));
    toggleSignupPassword.addEventListener('click', () => togglePasswordVisibility('signupPassword'));
    toggleConfirmPassword.addEventListener('click', () => togglePasswordVisibility('signupConfirmPassword'));
}

// Set up password visibility toggles
function setupPasswordToggles() {
    // Set initial password visibility to hidden
    document.getElementById('loginPassword').type = 'password';
    document.getElementById('signupPassword').type = 'password';
    document.getElementById('signupConfirmPassword').type = 'password';
}

// Select a role
function selectRole(card) {
    // Remove selected class from all cards
    roleCards.forEach(c => c.classList.remove('selected'));
    
    // Add selected class to clicked card
    card.classList.add('selected');
    
    // Store selected role
    selectedRole = card.dataset.role;
    
    // Show form for selected role
    updateFormForRole(selectedRole);
}

// Update form based on selected role
function updateFormForRole(role) {
    // In a real implementation, this would show role-specific fields
    // For now, we'll just show a message
    console.log(`Selected role: ${role}`);
}

// Toggle between login and signup forms
function toggleForm(formType) {
    if (formType === 'login') {
        loginToggle.classList.add('active');
        signupToggle.classList.remove('active');
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
    } else {
        signupToggle.classList.add('active');
        loginToggle.classList.remove('active');
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
    }
    
    // Clear any previous messages
    formMessage.textContent = '';
}

// Handle login
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!selectedRole) {
        showMessage('Please select a role first', 'error');
        return;
    }
    
    try {
        // Show loading state
        const loginButton = loginForm.querySelector('button[type="submit"]');
        const originalText = loginButton.textContent;
        loginButton.textContent = 'Logging in...';
        loginButton.disabled = true;
        
        // Sign in with email and password
        const userCredential = await firebase.auth().signInWithEmailAndPassword(email, password);
        const user = userCredential.user;
        
        // Store role in user's profile
        await firebase.firestore().collection('users').doc(user.uid).set({
            role: selectedRole,
            lastLogin: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
        
        // Redirect to dashboard based on role
        redirectToDashboard(selectedRole);
        
    } catch (error) {
        console.error('Login error:', error);
        showMessage(error.message, 'error');
    } finally {
        // Reset button state
        const loginButton = loginForm.querySelector('button[type="submit"]');
        loginButton.textContent = originalText;
        loginButton.disabled = false;
    }
}

// Handle signup
async function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    
    if (!selectedRole) {
        showMessage('Please select a role first', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage('Passwords do not match', 'error');
        return;
    }
    
    try {
        // Show loading state
        const signupButton = signupForm.querySelector('button[type="submit"]');
        const originalText = signupButton.textContent;
        signupButton.textContent = 'Creating account...';
        signupButton.disabled = true;
        
        // Create user with email and password
        const userCredential = await firebase.auth().createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;
        
        // Create user profile in Firestore
        await firebase.firestore().collection('users').doc(user.uid).set({
            name: name,
            email: email,
            role: selectedRole,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            lastLogin: firebase.firestore.FieldValue.serverTimestamp()
        });
        
        // Send email verification
        await user.sendEmailVerification();
        
        showMessage('Account created successfully! Please verify your email.', 'success');
        
        // Switch to login form
        toggleForm('login');
        
    } catch (error) {
        console.error('Signup error:', error);
        showMessage(error.message, 'error');
    } finally {
        // Reset button state
        const signupButton = signupForm.querySelector('button[type="submit"]');
        signupButton.textContent = originalText;
        signupButton.disabled = false;
    }
}

// Handle Google authentication
async function handleGoogleAuth() {
    try {
        // Show loading state
        const googleButton = googleAuthButton;
        const originalText = googleButton.innerHTML;
        googleButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing in...';
        googleButton.disabled = true;
        
        // Create GoogleAuthProvider
        const provider = new firebase.auth.GoogleAuthProvider();
        
        // Sign in with Google
        const result = await firebase.auth().signInWithPopup(provider);
        const user = result.user;
        
        // Check if user exists in our database
        const userDoc = await firebase.firestore().collection('users').doc(user.uid).get();
        
        if (!userDoc.exists) {
            // Create user profile for new Google user
            await firebase.firestore().collection('users').doc(user.uid).set({
                name: user.displayName,
                email: user.email,
                role: 'student', // Default role for new Google users
                photoURL: user.photoURL,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                lastLogin: firebase.firestore.FieldValue.serverTimestamp()
            });
        } else {
            // Update last login for existing user
            await firebase.firestore().collection('users').doc(user.uid).update({
                lastLogin: firebase.firestore.FieldValue.serverTimestamp()
            });
        }
        
        // Redirect to dashboard based on role
        // For simplicity, we'll redirect to student dashboard
        redirectToDashboard('student');
        
    } catch (error) {
        console.error('Google auth error:', error);
        showMessage(error.message, 'error');
    } finally {
        // Reset button state
        googleButton.innerHTML = originalText;
        googleButton.disabled = false;
    }
}

// Toggle password visibility
function togglePasswordVisibility(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.nextElementSibling.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Show message to user
function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = type;
    
    // Clear message after 5 seconds
    setTimeout(() => {
        formMessage.textContent = '';
        formMessage.className = '';
    }, 5000);
}

// Redirect to appropriate dashboard
function redirectToDashboard(role) {
    // In a real implementation, this would redirect to the appropriate dashboard
    // For now, we'll just show an alert
    alert(`Redirecting to ${role} dashboard...`);
    
    // In a real app, you would do:
    // window.location.href = `dashboard/${role}.html`;
    
    // For demo purposes, we'll redirect to superadmin dashboard
    if (role === 'superadmin') {
        window.location.href = 'dashboard/superadmin.html';
    } else {
        // For other roles, redirect to a generic dashboard
        window.location.href = 'dashboard/index.html';
    }
}