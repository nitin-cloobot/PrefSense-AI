# UI/UX Design Documentation for PrefSense AI

## Design System Overview

PrefSense AI follows Google Material Design 3 principles with a dark mode theme, optimized for a local-first, privacy-focused AI chat application. The design emphasizes clarity, accessibility, and intuitive user interactions.

## Design System Guidelines

### Color Palette

**Primary Colors:**
- **Color 1 (#0D0D0D)** - Base background, layer 0 elevation
- **Color 2 (#1A1A1A)** - Panel backgrounds, overlapping elements
- **Color 3 (#262626)** - Default button states, clickable elements
- **Color 4 (#333333)** - Hover states for interactive elements
- **Color 5 (#404040)** - Active/pressed states
- **Color 6 (#4D4D4D)** - Highest surface elevation (rare use)
- **Color 7 (#FFFFFF)** - Primary text, important buttons

**Accent Colors:**
- **Magenta (#C82FFF)** - Accent color for checkboxes, toggles, highlights
- **X Gradient** - Linear gradient from #C82FFF to #00AAFF for primary CTAs
- **Placeholder (#A8A8A8)** - Borders, hint text, secondary information

### Typography

**Font Family:** Montserrat (Google Fonts)
- **Regular (400)** - Body text, descriptions
- **Medium (500)** - Headlines, labels, important text
- **Semi-bold (600)** - Large headings only

**Font Sizes:**
- **H1:** 32px (Semi-bold) - Page titles
- **H2:** 24px (Medium) - Section headers
- **H3:** 20px (Medium) - Subsection headers
- **Body:** 16px (Regular) - Default text
- **Small:** 14px (Regular) - Secondary text, captions
- **Tiny:** 12px (Regular) - Timestamps, metadata

### Component Design Guidelines

#### Buttons

**Primary Buttons:**
- **Background:** X Gradient (#C82FFF to #00AAFF)
- **Text Color:** #FFFFFF
- **Border Radius:** Maximum corner roundness (capsule shape)
- **Padding:** 12px 24px
- **States:** Default, Hover (slightly lighter), Active (slightly darker)

**Secondary Buttons:**
- **Default:** Color 3 (#262626)
- **Hover:** Color 4 (#333333)
- **Active:** Color 5 (#404040)
- **Text Color:** #FFFFFF
- **Border Radius:** Maximum corner roundness

#### Text Inputs

**Design:**
- **Background:** Color 2 (#1A1A1A)
- **Border:** 0.5pt solid #A8A8A8
- **Border Radius:** 2-4px (rectangular with comfortable rounding)
- **Padding:** 12px 16px
- **Text Color:** #FFFFFF
- **Placeholder:** #A8A8A8

**States:**
- **Focus:** Border color changes to accent color
- **Error:** Border color changes to red
- **Disabled:** Reduced opacity, non-interactive

#### Icons

**Source:** Google Material Design Icons
- **Weight:** 200 (light, clean line icons)
- **Fill:** Off (outline style)
- **Size:** 24px for standard icons, 20px for small contexts
- **Color:** Inherit from parent or #A8A8A8 for secondary actions

#### Cards and Panels

**Background:** Color 2 (#1A1A1A)
**Border:** 0.5pt solid #A8A8A8
**Border Radius:** 8px
**Padding:** 16px
**Shadow:** Subtle elevation shadow for depth

## User Experience Flow

### Authentication Flow

1. **Landing Page**
   - Clean, minimal design with PrefSense AI branding
   - Login and Signup buttons prominently displayed
   - Brief value proposition text

2. **Login Page**
   - Email and password input fields
   - "Remember me" checkbox
   - "Forgot password" link
   - Clear error messaging

3. **Signup Page**
   - Email, password, and confirm password fields
   - Password strength indicator
   - Terms of service acceptance
   - Clear validation feedback

4. **API Key Setup**
   - Prominent Gemini API key input
   - Clear instructions for obtaining API key
   - Security notice about local storage
   - "Skip for now" option with limitations notice

### Chat Interface Flow

1. **Main Chat Interface**
   - **Left Sidebar:** Chat list with create new chat button
   - **Main Area:** Chat messages with input at bottom
   - **Header:** User menu and settings access

2. **Chat Creation**
   - "New Chat" button in sidebar
   - Instant creation with auto-generated title
   - Focus immediately on message input

3. **Message Interaction**
   - **User Messages:** Right-aligned, Color 3 background
   - **AI Messages:** Left-aligned, Color 2 background
   - **Typing Indicator:** Animated dots during AI response
   - **Message Actions:** Copy, regenerate (for AI messages)

4. **Chat Management**
   - **Rename Chat:** Click on chat title to edit inline
   - **Delete Chat:** Context menu or delete button
   - **Chat Search:** Filter chats by title or content

## Responsive Design Requirements

### Desktop (1024px+)
- **Layout:** Sidebar (300px) + Main content (flexible)
- **Chat List:** Always visible in sidebar
- **Message Input:** Full-width at bottom
- **Settings:** Modal overlay

### Tablet (768px - 1023px)
- **Layout:** Collapsible sidebar with toggle
- **Chat List:** Overlay sidebar when open
- **Message Input:** Full-width with larger touch targets
- **Settings:** Full-screen modal

### Mobile (320px - 767px)
- **Layout:** Single column, sidebar as overlay
- **Chat List:** Full-screen overlay with close button
- **Message Input:** Fixed at bottom with larger touch targets
- **Settings:** Full-screen with back navigation

## Accessibility Standards

### Color Contrast
- **Text on Background:** Minimum 4.5:1 contrast ratio
- **Interactive Elements:** Minimum 3:1 contrast ratio
- **Focus Indicators:** High contrast focus rings

### Keyboard Navigation
- **Tab Order:** Logical flow through interface
- **Focus Management:** Clear focus indicators
- **Keyboard Shortcuts:** Common shortcuts (Ctrl+N for new chat)

### Screen Reader Support
- **Semantic HTML:** Proper heading hierarchy
- **ARIA Labels:** Descriptive labels for interactive elements
- **Alt Text:** Meaningful descriptions for images
- **Live Regions:** Announce new messages and status changes

## Component Library Organization

### Layout Components
- **`Layout.tsx`** - Main application layout wrapper
- **`Header.tsx`** - Top navigation and user menu
- **`Sidebar.tsx`** - Chat list and navigation
- **`ChatInterface.tsx`** - Main chat area

### Form Components
- **`Input.tsx`** - Text input with validation
- **`Button.tsx`** - Primary and secondary buttons
- **`Checkbox.tsx`** - Custom styled checkboxes
- **`Modal.tsx`** - Overlay dialogs and forms

### Chat Components
- **`MessageList.tsx`** - Scrollable message container
- **`MessageBubble.tsx`** - Individual message display
- **`MessageInput.tsx`** - Text input with send button
- **`TypingIndicator.tsx`** - Animated typing indicator

### Utility Components
- **`LoadingSpinner.tsx`** - Loading states
- **`ErrorBoundary.tsx`** - Error handling
- **`Toast.tsx`** - Notification messages
- **`Tooltip.tsx`** - Contextual help

## User Journey Maps

### New User Onboarding
1. **Discovery:** User finds application
2. **Registration:** Create account with email/password
3. **API Key Setup:** Configure Gemini API key
4. **First Chat:** Send initial message to AI
5. **Preference Learning:** AI learns from interactions
6. **Ongoing Use:** Regular chat sessions with personalized responses

### Returning User Flow
1. **Login:** Quick authentication
2. **Chat Selection:** Choose from existing chats or create new
3. **Message Exchange:** Seamless conversation with AI
4. **Settings Management:** Update preferences or API key
5. **Logout:** Secure session termination

## Design Tool Integration

### Figma Integration
- **Design System:** Master components in Figma
- **Component Library:** Reusable UI components
- **Prototyping:** Interactive user flows
- **Handoff:** Developer-friendly specifications

### Development Handoff
- **Specifications:** Detailed component specifications
- **Assets:** Exported icons and images
- **Code Generation:** CSS and component templates
- **Testing:** Design system validation

## Performance Considerations

### Loading States
- **Skeleton Screens:** For chat list and messages
- **Progressive Loading:** Load messages as needed
- **Optimistic Updates:** Immediate UI feedback
- **Error States:** Clear error messaging and recovery

### Animation Guidelines
- **Micro-interactions:** Subtle hover and focus effects
- **Page Transitions:** Smooth navigation between screens
- **Loading Animations:** Engaging but not distracting
- **Performance:** 60fps animations, hardware acceleration

## Brand Guidelines

### Logo and Branding
- **Logo:** Clean, modern typography-based logo
- **Color Usage:** Consistent application of color palette
- **Typography:** Montserrat font family throughout
- **Voice:** Professional, helpful, privacy-focused

### Content Guidelines
- **Tone:** Friendly but professional
- **Language:** Clear, concise, accessible
- **Error Messages:** Helpful and actionable
- **Help Text:** Contextual and brief

## Quality Assurance

### Design Review Checklist
- [ ] Color contrast meets accessibility standards
- [ ] Typography hierarchy is clear and consistent
- [ ] Interactive elements have proper states
- [ ] Responsive design works across all breakpoints
- [ ] Loading and error states are handled gracefully
- [ ] Animations are smooth and purposeful
- [ ] Content is clear and user-friendly

### User Testing Considerations
- **Usability Testing:** Task-based testing scenarios
- **Accessibility Testing:** Screen reader and keyboard navigation
- **Performance Testing:** Load times and responsiveness
- **Cross-browser Testing:** Compatibility across browsers
- **Mobile Testing:** Touch interactions and responsive behavior
