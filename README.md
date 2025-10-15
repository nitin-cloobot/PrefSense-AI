# PrefSense AI

A locally-runnable, web-based AI chat application designed to provide a highly personalized and stateful conversational experience. The core differentiator is its ability to learn and inject user preferences into every subsequent interaction.

## Features

- **User Authentication**: Secure signup, login, and logout functionality
- **Chat Management**: Create and manage multiple chat sessions
- **Persistent History**: All chat history preserved across sessions
- **Preference Learning**: AI learns from interactions and personalizes responses
- **Markdown Support**: Rich text formatting for AI responses
- **Local-First**: Runs entirely on your local machine for privacy
- **Modern UI**: Clean, responsive interface based on Material Design 3

## Technology Stack

- **Frontend**: React with TypeScript
- **Backend**: Python (FastAPI)
- **Database**: SQLite
- **LLM**: Google Gemini API
- **Authentication**: JWT (JSON Web Tokens)

## Getting Started

### Prerequisites

- Python 3.8+
- Node.js 16+
- Google Gemini API key

### Quick Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/prefsense-ai.git
   cd prefsense-ai
   ```

2. Run the setup script:
   ```bash
   python scripts/setup.py
   ```

3. Start the development servers:
   ```bash
   python scripts/start_dev.py
   ```

4. Open your browser and navigate to `http://localhost:3000`

### Manual Setup

If you prefer to set up manually:

1. **Backend Setup:**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

2. **Frontend Setup:**
   ```bash
   cd frontend
   npm install
   ```

3. **Environment Configuration:**
   Create a `.env` file in the backend directory:
   ```env
   DEBUG=True
   SECRET_KEY=your-secret-key-for-development
   ACCESS_TOKEN_EXPIRE_MINUTES=1440
   SQLITE_DB_FILE=prefsense.db
   ```

4. **Running the Application:**
   ```bash
   # Terminal 1 - Backend
   cd backend
   python run.py
   
   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

## Usage

1. **Sign Up**: Create an account with your email and password
2. **API Key**: Add your Gemini API key in the settings page
3. **Create Chat**: Start a new chat session
4. **Send Messages**: Interact with the AI and see your preferences being learned
5. **Multiple Sessions**: Create different chat sessions for different topics

## Project Structure

The project follows a structured organization:

- `/backend`: FastAPI server with SQLite database
  - `/app`: Main application code
    - `/models`: Database models
    - `/api`: API routes
    - `/services`: Business logic
    - `/utils`: Utility functions
- `/frontend`: React application
  - `/src`: Source code
    - `/components`: Reusable UI components
    - `/pages`: Page-level components
    - `/services`: API communication
    - `/context`: State management
    - `/styles`: CSS styles

## Documentation

For more detailed documentation, see the `/Docs` folder:

- `Implementation.md`: Development implementation plan
- `project_structure.md`: Project organization guide
- `UI_UX_doc.md`: Design system and user experience guide
- `Bug_Tracking.md`: Bug management system

## License

This project is licensed under the MIT License - see the LICENSE file for details.
