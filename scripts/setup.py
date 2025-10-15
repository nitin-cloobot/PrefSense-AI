#!/usr/bin/env python3
"""
Setup script for PrefSense AI development environment.
"""
import os
import sys
import subprocess
from pathlib import Path

def run_command(command, cwd=None):
    """Run a command and handle errors."""
    try:
        result = subprocess.run(command, shell=True, check=True, cwd=cwd, capture_output=True, text=True)
        print(f"✓ {command}")
        return result.stdout
    except subprocess.CalledProcessError as e:
        print(f"✗ {command}")
        print(f"Error: {e.stderr}")
        return None

def setup_backend():
    """Set up the backend environment."""
    print("Setting up backend...")
    
    # Create virtual environment
    if not os.path.exists("backend/venv"):
        run_command("python -m venv venv", cwd="backend")
    
    # Install dependencies
    run_command("venv/Scripts/pip install -r requirements.txt", cwd="backend")
    
    # Create .env file if it doesn't exist
    env_file = Path("backend/.env")
    if not env_file.exists():
        env_content = """DEBUG=True
SECRET_KEY=your-secret-key-for-development
ACCESS_TOKEN_EXPIRE_MINUTES=1440
SQLITE_DB_FILE=prefsense.db
"""
        env_file.write_text(env_content)
        print("✓ Created .env file")
    
    print("Backend setup complete!")

def setup_frontend():
    """Set up the frontend environment."""
    print("Setting up frontend...")
    
    # Install dependencies
    run_command("npm install", cwd="frontend")
    
    print("Frontend setup complete!")

def main():
    """Main setup function."""
    print("PrefSense AI Development Setup")
    print("=" * 40)
    
    # Check if we're in the right directory
    if not os.path.exists("backend") or not os.path.exists("frontend"):
        print("Error: Please run this script from the project root directory")
        sys.exit(1)
    
    # Set up backend
    setup_backend()
    
    # Set up frontend
    setup_frontend()
    
    print("\nSetup complete! You can now run:")
    print("  Backend: cd backend && python run.py")
    print("  Frontend: cd frontend && npm run dev")

if __name__ == "__main__":
    main()
