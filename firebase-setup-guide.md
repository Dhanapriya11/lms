# Firebase Setup Guide for School LMS

This guide will help you set up Firebase properly to avoid authentication errors.

## Step 1: Enable Authentication Providers

### Enable Email/Password Authentication
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Navigate to **Authentication** -> **Sign-in method**
4. Find **Email/Password** provider
5. Click the edit icon (pencil)
6. Toggle to **Enable**
7. Click **Save**

### Enable Google Authentication
1. In the same **Sign-in method** page
2. Find **Google** provider
3. Click the edit icon (pencil)
4. Toggle to **Enable**
5. Enter your support email
6. Click **Save**

## Step 2: Configure OAuth Redirect Domains

For Google Sign-In to work properly:
1. In Firebase Console, go to **Authentication** -> **Settings** tab
2. In **Authorized domains** section, add:
   - localhost
   - 127.0.0.1
   - Your production domain (when deploying)

## Step 3: Enable Firestore Database

1. In Firebase Console, click **Firestore Database** in the left sidebar
2. Click **Create database**
3. Choose **Start in test mode** (for development only)
4. Select a location near you
5. Click **Enable**

## Step 4: Set Firestore Security Rules

1. In Firestore Database, go to **Rules** tab
2. Replace with these rules for development:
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
3. Click **Publish**

For production, use more secure rules:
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

## Step 5: Test Authentication

After completing the above steps:
1. Restart your development server:
   ```bash
   npm run dev
   ```
2. Try signing up with email/password
3. Try signing in with Google

## Common Issues and Solutions

### auth/operation-not-allowed
**Cause**: Sign-in provider not enabled
**Solution**: Enable the provider in Firebase Console -> Authentication -> Sign-in method

### auth/api-key-not-valid
**Cause**: Incorrect API key
**Solution**: Verify API key in Firebase Console -> Project Settings -> General

### auth/unauthorized-domain
**Cause**: Domain not authorized for OAuth operations
**Solution**: Add domain to Firebase Console -> Authentication -> Settings -> Authorized domains

### permission-denied (Firestore)
**Cause**: Security rules don't allow access
**Solution**: Update Firestore rules to allow necessary access

## Need Help?

If you're still experiencing issues:
1. Check browser console for detailed error messages
2. Verify all Firebase configuration values
3. Ensure you're using the correct Firebase project
4. Contact Firebase support if issues persist