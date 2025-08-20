# Login Page UI Design Specification

## Design Concept
Create a visually appealing login page with a gradient color scheme inspired by lovable.dev, featuring role-based access control with intuitive card selection.

## Color Palette
- Primary Gradient: Purple to Pink (#8A2BE2 to #FF69B4)
- Secondary Colors: 
  - Dark Purple: #4B0082
  - Light Pink: #FFB6C1
  - White: #FFFFFF
  - Dark Text: #333333
  - Card Backgrounds:
    - Student: Light Blue Gradient
    - Parent: Light Green Gradient
    - Teacher: Light Yellow Gradient
    - Admin: Light Orange Gradient
    - Super Admin: Light Purple Gradient

## Layout Structure
```
+----------------------------------------------------------+
|  Logo/Brand Name (Top Left)                              |
+----------------------+-----------------------------------+
|                      |                                   |
|  Role Selection     |  Authentication Form              |
|  Cards (Left)        |  (Right)                          |
|                      |                                   |
|  [ Student ]         |  [ Email Input ]                  |
|  [ Parent  ]         |  [ Password Input ]               |
|  [ Teacher ]         |  [ Login Button ]                 |
|  [ Admin   ]         |  [ Google Button ]                |
|  [ Super   ]         |  [ Signup Toggle ]                |
|                      |                                   |
+----------------------+-----------------------------------+
|  Footer (Copyright, Terms, etc.)                         |
+----------------------------------------------------------+
```

## UI Components

### 1. Header Section
- Logo/Brand Name (Top Left)
- Tagline: "Learning Management System"
- Language selector (optional)

### 2. Role Selection Cards
Five interactive cards arranged vertically:
1. Student Card
   - Icon: 🎓
   - Background: Light Blue Gradient
   - Border: Blue Accent
   - Text: "Student Portal"

2. Parent Card
   - Icon: 👨‍👩‍👧‍👦
   - Background: Light Green Gradient
   - Border: Green Accent
   - Text: "Parent Portal"

3. Teacher Card
   - Icon: 👩‍🏫
   - Background: Light Yellow Gradient
   - Border: Yellow Accent
   - Text: "Teacher Portal"

4. Admin Card
   - Icon: 👨‍💼
   - Background: Light Orange Gradient
   - Border: Orange Accent
   - Text: "Admin Portal"

5. Super Admin Card
   - Icon: 🦸
   - Background: Light Purple Gradient
   - Border: Purple Accent
   - Text: "Super Admin Portal"

### 3. Authentication Forms
Two toggleable sections:

#### Login Form
- Email input with validation
- Password input with show/hide toggle
- "Forgot Password" link
- Login button with loading state
- Divider with "or" text
- "Continue with Google" button with Google icon

#### Signup Form
- Name input with validation
- Email input with validation
- Password input with strength indicator
- Confirm Password input
- Signup button with loading state
- Terms and conditions checkbox

### 4. Form Toggle
- Link to switch between login and signup forms
- Text: "Don't have an account? Sign up" / "Already have an account? Login"

## Responsive Design
- Mobile-first approach
- Single column layout on mobile devices
- Card selection above form on smaller screens
- Touch-friendly elements (minimum 44px tap targets)
- Proper spacing and padding for all screen sizes

## User Flow
1. User lands on login page
2. User selects a role card (visually highlighted when selected)
3. Authentication form appears/updates based on role selection
4. User chooses to login or signup
5. User enters credentials or uses Google authentication
6. Upon successful authentication, user is redirected to role-specific dashboard

## Accessibility Features
- Proper contrast ratios for text (minimum 4.5:1)
- Keyboard navigation support (tab order)
- Screen reader compatibility (ARIA labels)
- Focus indicators for interactive elements
- Semantic HTML structure
- Alt text for images/icons

## Animation and Interactions
- Smooth transitions between form states (300ms ease)
- Card selection feedback (scale up, shadow)
- Loading states for authentication actions
- Error message animations (shake, color change)
- Hover effects on buttons and cards
- Micro-interactions for form inputs

## Typography
- Primary Font: Modern sans-serif (e.g., Roboto, Open Sans)
- Font Sizes:
  - Header: 24px
  - Tagline: 16px
  - Card titles: 18px
  - Form labels: 14px
  - Form inputs: 16px
  - Buttons: 16px
  - Footer: 12px

## Spacing and Layout
- Container max-width: 1200px
- Card width: 300px
- Form width: 350px
- Padding: 20px (desktop), 15px (mobile)
- Margin between elements: 16px
- Border radius: 8px for cards, 4px for buttons

## Icons and Visual Elements
- SVG icons for role cards
- Google logo for social authentication
- Loading spinner for authentication actions
- Error icons for form validation messages
- Success indicators for completed actions

## Error Handling UI
- Inline validation messages
- Error state styling for form fields
- Toast notifications for system errors
- Clear error messaging for users