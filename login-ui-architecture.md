# Login Page UI Architecture

## Design Concept
Create a visually appealing login page with a gradient color scheme inspired by lovable.dev, featuring role-based access control with intuitive card selection.

## Color Palette
- Primary Gradient: Purple to Pink (#8A2BE2 to #FF69B4)
- Secondary Colors: 
  - Dark Purple: #4B0082
  - Light Pink: #FFB6C1
  - White: #FFFFFF
  - Dark Text: #333333

## UI Components

### 1. Header Section
- Logo/Brand Name
- Tagline: "Learning Management System"

### 2. Role Selection Cards
Five interactive cards arranged in a grid:
1. Student Card
   - Icon: 🎓
   - Background: Light Blue Gradient
   - Border: Blue Accent

2. Parent Card
   - Icon: 👨‍👩‍👧‍👦
   - Background: Light Green Gradient
   - Border: Green Accent

3. Teacher Card
   - Icon: 👩‍🏫
   - Background: Light Yellow Gradient
   - Border: Yellow Accent

4. Admin Card
   - Icon: 👨‍💼
   - Background: Light Orange Gradient
   - Border: Orange Accent

5. Super Admin Card
   - Icon: 🦸
   - Background: Light Purple Gradient
   - Border: Purple Accent

### 3. Authentication Forms
Two toggleable sections:
- Login Form
  - Email input
  - Password input
  - "Forgot Password" link
  - Login button

- Signup Form
  - Name input
  - Email input
  - Password input
  - Confirm Password input
  - Signup button

### 4. Social Authentication
- "Continue with Google" button with Google icon
- Divider with "or" text

### 5. Form Toggle
- Link to switch between login and signup forms

## Responsive Design
- Mobile-first approach
- Grid layout that adapts to different screen sizes
- Touch-friendly elements for mobile devices

## User Flow
1. User selects a role card
2. Form section updates to show relevant options
3. User chooses to login or signup
4. User enters credentials or uses Google authentication
5. Upon successful authentication, user is redirected to role-specific dashboard

## Accessibility Features
- Proper contrast ratios for text
- Keyboard navigation support
- Screen reader compatibility
- Focus indicators for interactive elements

## Animation and Interactions
- Smooth transitions between form states
- Card selection feedback (scale, shadow)
- Loading states for authentication actions
- Error message animations