// Dashboard JavaScript functionality

// DOM Elements
const sidebarLinks = document.querySelectorAll('.sidebar-nav a');
const userProfile = document.querySelector('.user-profile');
const notificationBtn = document.querySelector('.notification-btn');

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    initializeDashboard();
});

// Set up event listeners
function setupEventListeners() {
    // Sidebar navigation
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            setActiveSidebarItem(this);
            loadDashboardSection(this.getAttribute('href'));
        });
    });

    // User profile dropdown
    userProfile.addEventListener('click', function() {
        // In a real implementation, this would toggle a dropdown menu
        alert('User profile menu would open here');
    });

    // Notification button
    notificationBtn.addEventListener('click', function() {
        // In a real implementation, this would show notifications
        alert('Notifications would appear here');
    });
}

// Set active sidebar item
function setActiveSidebarItem(clickedLink) {
    // Remove active class from all items
    document.querySelectorAll('.sidebar-nav li').forEach(item => {
        item.classList.remove('active');
    });

    // Add active class to clicked item's parent
    clickedLink.parentElement.classList.add('active');
}

// Load dashboard section
function loadDashboardSection(section) {
    // In a real implementation, this would load the appropriate section
    console.log('Loading section:', section);
    
    // For demo purposes, we'll just show an alert
    alert(`Loading ${section} section...`);
}

// Initialize dashboard
function initializeDashboard() {
    // In a real implementation, this would:
    // 1. Check user authentication
    // 2. Load user data
    // 3. Initialize charts
    // 4. Load recent activity
    // 5. Set up real-time listeners
    
    console.log('Dashboard initialized');
    
    // Check authentication
    checkAuth();
}

// Check user authentication
function checkAuth() {
    // In a real implementation, this would check Firebase auth state
    // For demo purposes, we'll assume the user is authenticated
    
    // Example of how this would work with Firebase:
    /*
    firebase.auth().onAuthStateChanged(user => {
        if (user) {
            // User is signed in
            loadUserData(user);
        } else {
            // User is signed out
            window.location.href = '../index.html';
        }
    });
    */
    
    console.log('User authentication checked');
}

// Load user data
function loadUserData(user) {
    // In a real implementation, this would load user data from Firestore
    console.log('Loading user data for:', user);
    
    // Example of how this would work with Firestore:
    /*
    firebase.firestore().collection('users').doc(user.uid).get()
        .then(doc => {
            if (doc.exists) {
                const userData = doc.data();
                // Update UI with user data
                document.querySelector('.user-name').textContent = userData.name;
                // Check if user has superadmin role
                if (userData.role !== 'superadmin') {
                    // Redirect to appropriate dashboard
                    window.location.href = `../dashboard/${userData.role}.html`;
                }
            }
        })
        .catch(error => {
            console.error('Error loading user data:', error);
        });
    */
}

// Feature card click handlers
document.addEventListener('click', function(e) {
    // Role Management card
    if (e.target.closest('.feature-card') && 
        e.target.closest('.feature-card').querySelector('h3').textContent === 'Role Management') {
        handleRoleManagement();
    }
    
    // Lifecycle Automation card
    if (e.target.closest('.feature-card') && 
        e.target.closest('.feature-card').querySelector('h3').textContent === 'Lifecycle Automation') {
        handleLifecycleAutomation();
    }
    
    // AI Prediction card
    if (e.target.closest('.feature-card') && 
        e.target.closest('.feature-card').querySelector('h3').textContent === 'AI Prediction') {
        handleAIPrediction();
    }
    
    // Content Moderation card
    if (e.target.closest('.feature-card') && 
        e.target.closest('.feature-card').querySelector('h3').textContent === 'Content Moderation') {
        handleContentModeration();
    }
    
    // Calendar Automation card
    if (e.target.closest('.feature-card') && 
        e.target.closest('.feature-card').querySelector('h3').textContent === 'Calendar Automation') {
        handleCalendarAutomation();
    }
    
    // Parent Communication card
    if (e.target.closest('.feature-card') && 
        e.target.closest('.feature-card').querySelector('h3').textContent === 'Parent Communication') {
        handleParentCommunication();
    }
});

// Feature handlers
function handleRoleManagement() {
    alert('Role Management feature would open here');
    // In a real implementation, this would open the role management interface
}

function handleLifecycleAutomation() {
    alert('Lifecycle Automation feature would open here');
    // In a real implementation, this would open the lifecycle automation interface
}

function handleAIPrediction() {
    alert('AI Prediction feature would open here');
    // In a real implementation, this would open the AI prediction interface
}

function handleContentModeration() {
    alert('Content Moderation feature would open here');
    // In a real implementation, this would open the content moderation interface
}

function handleCalendarAutomation() {
    alert('Calendar Automation feature would open here');
    // In a real implementation, this would open the calendar automation interface
}

function handleParentCommunication() {
    alert('Parent Communication feature would open here');
    // In a real implementation, this would open the parent communication interface
}

// Utility functions
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function formatTime(date) {
    return new Date(date).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Export functions for use in other modules
export {
    setActiveSidebarItem,
    loadDashboardSection,
    checkAuth,
    loadUserData,
    handleRoleManagement,
    handleLifecycleAutomation,
    handleAIPrediction,
    handleContentModeration,
    handleCalendarAutomation,
    handleParentCommunication,
    formatDate,
    formatTime
};