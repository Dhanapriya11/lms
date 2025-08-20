# School LMS - Learning Management System

A modern, professional Learning Management System with beautiful UI, role-based access control, and comprehensive features for educational institutions.

## Features

### 🔐 Authentication & Security
- Beautiful login page with role selection
- Email/Password authentication
- Google Sign-In integration
- Role-based access control (Student, Parent, Teacher, Admin, Super Admin)
- Secure user sessions and logout functionality

### 🎯 Role-Based Dashboards
- **Student Dashboard**: Course management, assignments, grades, and progress tracking
- **Parent Dashboard**: Child progress monitoring and communication
- **Teacher Dashboard**: Course creation, assignment management, and student feedback
- **Admin Dashboard**: System management and user administration
- **Super Admin Dashboard**: Complete system control with all features

### 🏗️ Super Admin Features
1. **Role and Access Management**
   - Create and manage roles with precise permissions
   - Role-based access control (RBAC) with scope management

2. **Student and Staff Lifecycle Automation**
   - Handle admissions, promotions, transfers, and graduations
   - Bulk operations via CSV/API-based automation

3. **School-Wide Performance and Analytics Dashboard**
   - Monitor student progress and teacher activity
   - Attendance tracking and login trends
   - Visual reports and exportable data

4. **AI-Based Student Risk and Performance Prediction**
   - Automatically identify students at academic risk
   - Predict future outcomes using AI models
   - Intervention recommendations

5. **Assignment and Report Automation (AI-Powered)**
   - Auto-generate quizzes from learning material
   - Create consistent, performance-based report card remarks

6. **Content Moderation and Quality Control**
   - Review and control educational content
   - Policy compliance validation
   - Quality scoring system

7. **Custom Branding and Theming**
   - Apply school-specific themes and logos
   - Personalize the LMS interface for all users

8. **Calendar and Event Automation**
   - Configure academic calendars and events
   - Broadcast to all user dashboards
   - Auto-sync functionality

9. **Parent Communication and Alert Management**
   - Configure real-time alerts for attendance, results, and circulars
   - Multi-channel communication (SMS, Email, App notifications)

10. **Scholarship and Workshop Updates**
    - Notifications for nearby college workshops
    - Scholarship updates from government and non-government organizations

11. **Data Security, Backup, and Geo-Fencing**
    - Secure data backups and encrypted storage
    - Role-based access control
    - Geo-location validation for mobile attendance

## Technologies Used

### Frontend
- **React.js** - Modern JavaScript framework
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Chart.js** - Data visualization library
- **React Router** - Client-side routing
- **Firebase** - Authentication and database services

### Backend
- **Firebase Authentication** - Secure user authentication
- **Firebase Firestore** - NoSQL database for storing user data
- **Firebase Storage** - File storage for educational content

## Project Structure

```
lms/
├── src/
│   ├── components/
│   │   ├── Login.jsx          # Login page component
│   │   ├── Logout.jsx         # Logout component
│   │   ├── SuperAdminDashboard.jsx  # Super Admin dashboard
│   │   └── GenericDashboard.jsx     # Generic user dashboard
│   ├── App.jsx                # Main application component
│   ├── main.jsx               # Entry point
│   ├── firebase.js            # Firebase configuration
│   └── index.css              # Global styles
├── public/
│   └── index.html             # HTML template
├── package.json               # Dependencies and scripts
└── README.md                  # This file
```

## Setup Instructions

### Prerequisites
1. Node.js (v14 or higher)
2. npm (v6 or higher)
3. Firebase account

### Installation

1. **Clone the repository:**
```bash
git clone <repository-url>
cd lms
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up Firebase Authentication:**
   - Go to the [Firebase Console](https://console.firebase.google.com/)
   - Select your project or create a new one
   - Navigate to **Authentication** -> **Sign-in method**
   - Enable the following sign-in providers:
     - **Email/Password** - Toggle to enable
     - **Google** - Toggle to enable and configure

4. **Configure Firebase credentials:**
   The Firebase configuration is already set up in `src/firebase.js` with the provided credentials.

5. **Enable Firestore Database:**
   - In Firebase Console, go to **Firestore Database**
   - Click **Create database**
   - Choose **Start in test mode** (for development) or **Start in production mode** (for production)
   - Select a location and click **Enable**

6. **Set up Firebase Security Rules:**
   - In Firestore Database, go to **Rules** tab
   - Replace the default rules with these security rules:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       // Users can read their own profile
       match /users/{userId} {
         allow read, update: if request.auth != null && request.auth.uid == userId;
         allow create: if request.auth != null;
       }
       
       // Roles can be read by authenticated users
       match /roles/{roleId} {
         allow read: if request.auth != null;
       }
       
       // Only super admins can write to roles
       match /roles/{roleId} {
         allow write: if request.auth != null && 
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'superadmin';
       }
     }
   }
   ```

7. **Run the application:**
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Troubleshooting Common Issues

### Firebase Error: auth/operation-not-allowed
This error occurs when a sign-in provider is not enabled in Firebase Console:
1. Go to Firebase Console -> Authentication -> Sign-in method
2. Enable **Email/Password** and **Google** sign-in providers
3. Save the changes and try again

### Firebase Error: auth/api-key-not-valid
This error occurs when Firebase API key is incorrect:
1. Check that the API key in `src/firebase.js` is correct
2. Ensure you're using the correct Firebase project credentials
3. Verify the API key hasn't been revoked in Firebase Console

### Firestore Permission Denied
This error occurs when security rules don't allow access:
1. Go to Firebase Console -> Firestore Database -> Rules
2. Update rules to allow the necessary access
3. For development, you can use test rules (not recommended for production):
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if true;
       }
     }
   }
   ```

## Usage

### Login Process
1. Visit the login page
2. Select your role from the role cards
3. Choose to login or sign up
4. Enter your credentials or use Google authentication
5. You'll be redirected to your role-specific dashboard

### Role-Specific Features
- **Student**: View courses, assignments, grades, and progress
- **Parent**: Monitor child's academic progress and receive notifications
- **Teacher**: Create and manage courses, assign tasks, and provide feedback
- **Admin**: Manage users and system settings
- **Super Admin**: Full system control with all administrative features

### Logout
- Click the logout icon in the top right corner of any dashboard
- You'll be redirected to the login page

## Design Features

### Beautiful UI Elements
- **Gradient Color Scheme**: Professional purple to pink gradient inspired by lovable.dev
- **Transparency Effects**: Glass-morphism design with backdrop blur
- **Glowing Effects**: Subtle shadows and glow effects for depth
- **Smooth Animations**: Hover effects, transitions, and loading states
- **Responsive Design**: Fully responsive for all device sizes

### Professional Components
- **Role Selection Cards**: Visually distinct cards for each role
- **Dashboard Layout**: Clean, organized dashboard with intuitive navigation
- **Data Visualization**: Interactive charts and graphs for analytics
- **Form Validation**: Real-time form validation and feedback
- **Loading States**: Smooth loading indicators and transitions

## Security Features

- **Firebase Authentication**: Secure user authentication
- **Role-Based Access Control**: Prevent unauthorized access to features
- **Data Encryption**: Secure data storage and transmission
- **Session Management**: Secure session handling
- **Input Validation**: Protection against common security vulnerabilities

## Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile devices
- All modern browsers

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please contact:
- Email: support@school-lms.com
- GitHub Issues: [Create an issue](https://github.com/yourusername/school-lms/issues)

## Author

Created with ❤️ for Educational Institutions

---

*School LMS - Empowering Education Through Technology*