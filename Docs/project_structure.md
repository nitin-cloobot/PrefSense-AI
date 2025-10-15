# Project Structure

## Root Directory

```
prefsense-ai/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   ├── user.py
│   │   │   ├── chat.py
│   │   │   └── message.py
│   │   ├── api/
│   │   │   ├── __init__.py
│   │   │   ├── auth.py
│   │   │   ├── chats.py
│   │   │   ├── messages.py
│   │   │   └── users.py
│   │   ├── services/
│   │   │   ├── __init__.py
│   │   │   ├── auth_service.py
│   │   │   ├── chat_service.py
│   │   │   ├── gemini_service.py
│   │   │   └── preference_service.py
│   │   ├── middleware/
│   │   │   ├── __init__.py
│   │   │   ├── auth_middleware.py
│   │   │   └── cors_middleware.py
│   │   └── utils/
│   │       ├── __init__.py
│   │       ├── security.py
│   │       ├── validators.py
│   │       └── helpers.py
│   ├── migrations/
│   │   ├── __init__.py
│   │   └── versions/
│   ├── tests/
│   │   ├── __init__.py
│   │   ├── test_auth.py
│   │   ├── test_chats.py
│   │   └── test_messages.py
│   ├── requirements.txt
│   ├── .env.example
│   └── run.py
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   ├── favicon.ico
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   ├── SignupForm.tsx
│   │   │   │   └── AuthGuard.tsx
│   │   │   ├── chat/
│   │   │   │   ├── ChatInterface.tsx
│   │   │   │   ├── MessageList.tsx
│   │   │   │   ├── MessageInput.tsx
│   │   │   │   ├── MessageBubble.tsx
│   │   │   │   └── ChatSidebar.tsx
│   │   │   ├── common/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Input.tsx
│   │   │   │   ├── Modal.tsx
│   │   │   │   ├── LoadingSpinner.tsx
│   │   │   │   └── ErrorBoundary.tsx
│   │   │   └── layout/
│   │   │       ├── Header.tsx
│   │   │       ├── Sidebar.tsx
│   │   │       └── Layout.tsx
│   │   ├── pages/
│   │   │   ├── LoginPage.tsx
│   │   │   ├── SignupPage.tsx
│   │   │   ├── ChatPage.tsx
│   │   │   ├── SettingsPage.tsx
│   │   │   └── NotFoundPage.tsx
│   │   ├── services/
│   │   │   ├── api.ts
│   │   │   ├── auth.ts
│   │   │   ├── chat.ts
│   │   │   └── message.ts
│   │   ├── hooks/
│   │   │   ├── useAuth.ts
│   │   │   ├── useChat.ts
│   │   │   └── useApi.ts
│   │   ├── context/
│   │   │   ├── AuthContext.tsx
│   │   │   └── ChatContext.tsx
│   │   ├── utils/
│   │   │   ├── constants.ts
│   │   │   ├── helpers.ts
│   │   │   └── validators.ts
│   │   ├── styles/
│   │   │   ├── globals.css
│   │   │   ├── components/
│   │   │   │   ├── Button.css
│   │   │   │   ├── Input.css
│   │   │   │   ├── ChatInterface.css
│   │   │   │   └── MessageBubble.css
│   │   │   └── themes/
│   │   │       ├── colors.css
│   │   │       └── typography.css
│   │   ├── types/
│   │   │   ├── auth.ts
│   │   │   ├── chat.ts
│   │   │   ├── message.ts
│   │   │   └── api.ts
│   │   ├── App.tsx
│   │   ├── index.tsx
│   │   └── router.tsx
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── vite.config.ts
├── docs/
│   ├── Implementation.md
│   ├── project_structure.md
│   ├── UI_UX_doc.md
│   └── API_documentation.md
├── scripts/
│   ├── setup.py
│   ├── start_dev.py
│   └── deploy.py
├── .env.example
├── .gitignore
├── README.md
└── requirements.txt
```

## Detailed Structure

### Backend Structure

**`backend/app/`** - Main application directory
- **`main.py`** - FastAPI application entry point with route configuration
- **`config.py`** - Application configuration and environment variables
- **`database.py`** - Database connection and session management

**`backend/app/models/`** - SQLAlchemy database models
- **`user.py`** - User model with authentication fields and preferences
- **`chat.py`** - Chat session model with user relationships
- **`message.py`** - Message model with chat relationships and timestamps

**`backend/app/api/`** - API route handlers
- **`auth.py`** - Authentication endpoints (login, signup, logout)
- **`chats.py`** - Chat management endpoints
- **`messages.py`** - Message handling endpoints
- **`users.py`** - User profile and settings endpoints

**`backend/app/services/`** - Business logic layer
- **`auth_service.py`** - Authentication and JWT handling
- **`chat_service.py`** - Chat creation and management logic
- **`gemini_service.py`** - Gemini API integration and response handling
- **`preference_service.py`** - User preference learning and injection

**`backend/app/middleware/`** - Request/response middleware
- **`auth_middleware.py`** - JWT token validation
- **`cors_middleware.py`** - Cross-origin request handling

**`backend/app/utils/`** - Utility functions
- **`security.py`** - Password hashing and security utilities
- **`validators.py`** - Input validation and sanitization
- **`helpers.py`** - General utility functions

### Frontend Structure

**`frontend/src/components/`** - Reusable UI components
- **`auth/`** - Authentication-related components
- **`chat/`** - Chat interface components
- **`common/`** - Shared UI components
- **`layout/`** - Layout and navigation components

**`frontend/src/pages/`** - Page-level components
- **`LoginPage.tsx`** - User login interface
- **`SignupPage.tsx`** - User registration interface
- **`ChatPage.tsx`** - Main chat interface
- **`SettingsPage.tsx`** - User settings and API key management

**`frontend/src/services/`** - API communication layer
- **`api.ts`** - Base API client configuration
- **`auth.ts`** - Authentication API calls
- **`chat.ts`** - Chat-related API calls
- **`message.ts`** - Message API calls

**`frontend/src/hooks/`** - Custom React hooks
- **`useAuth.ts`** - Authentication state management
- **`useChat.ts`** - Chat state management
- **`useApi.ts`** - API call utilities

**`frontend/src/context/`** - React context providers
- **`AuthContext.tsx`** - Global authentication state
- **`ChatContext.tsx`** - Global chat state management

**`frontend/src/styles/`** - Styling and themes
- **`globals.css`** - Global styles and CSS variables
- **`components/`** - Component-specific styles
- **`themes/`** - Theme definitions and design tokens

**`frontend/src/types/`** - TypeScript type definitions
- **`auth.ts`** - Authentication-related types
- **`chat.ts`** - Chat and message types
- **`api.ts`** - API response types

### Configuration Files

**Root Level:**
- **`.env.example`** - Environment variables template
- **`.gitignore`** - Git ignore patterns
- **`README.md`** - Project documentation
- **`requirements.txt`** - Python dependencies

**Backend:**
- **`requirements.txt`** - Python package dependencies
- **`.env.example`** - Backend environment variables
- **`run.py`** - Development server runner

**Frontend:**
- **`package.json`** - Node.js dependencies and scripts
- **`tsconfig.json`** - TypeScript configuration
- **`vite.config.ts`** - Vite build configuration
- **`tailwind.config.js`** - Tailwind CSS configuration

### Documentation Structure

**`docs/`** - Project documentation
- **`Implementation.md`** - Development implementation plan
- **`project_structure.md`** - This file - project organization
- **`UI_UX_doc.md`** - Design system and UI guidelines
- **`API_documentation.md`** - API endpoint documentation

### Scripts and Automation

**`scripts/`** - Development and deployment scripts
- **`setup.py`** - Initial project setup automation
- **`start_dev.py`** - Development environment startup
- **`deploy.py`** - Production deployment automation

## File Naming Conventions

### Backend (Python)
- **Files:** snake_case (e.g., `auth_service.py`)
- **Classes:** PascalCase (e.g., `UserModel`)
- **Functions:** snake_case (e.g., `get_user_by_id`)
- **Constants:** UPPER_SNAKE_CASE (e.g., `API_BASE_URL`)

### Frontend (TypeScript/React)
- **Files:** PascalCase for components (e.g., `ChatInterface.tsx`)
- **Files:** camelCase for utilities (e.g., `apiClient.ts`)
- **Components:** PascalCase (e.g., `MessageBubble`)
- **Functions:** camelCase (e.g., `handleSubmit`)
- **Constants:** UPPER_SNAKE_CASE (e.g., `API_ENDPOINTS`)

### Database
- **Tables:** snake_case (e.g., `user_preferences`)
- **Columns:** snake_case (e.g., `created_at`)
- **Indexes:** descriptive names (e.g., `idx_user_email`)

## Module Organization Patterns

### Backend Organization
1. **Separation of Concerns:** Models, services, and API routes are separated
2. **Dependency Injection:** Services are injected into API routes
3. **Middleware Pattern:** Authentication and CORS handled via middleware
4. **Service Layer:** Business logic isolated in service classes

### Frontend Organization
1. **Component Hierarchy:** Components organized by feature and reusability
2. **Custom Hooks:** Business logic extracted into reusable hooks
3. **Context Providers:** Global state management via React context
4. **Service Layer:** API calls abstracted into service modules

### Asset Organization
- **Images:** `frontend/public/images/` for static assets
- **Icons:** `frontend/src/assets/icons/` for SVG icons
- **Styles:** Component-scoped CSS files
- **Fonts:** `frontend/public/fonts/` for custom fonts

## Build and Deployment Structure

### Development
- **Backend:** `uvicorn app.main:app --reload` for development server
- **Frontend:** `npm run dev` for Vite development server
- **Database:** SQLite file in `backend/data/` directory

### Production
- **Backend:** Gunicorn with Uvicorn workers
- **Frontend:** Static build served by backend or separate web server
- **Database:** SQLite file with backup strategy
- **Environment:** Docker containers for consistent deployment
