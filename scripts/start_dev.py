#!/usr/bin/env python3
"""
Development server startup script for PrefSense AI.
"""
import os
import sys
import subprocess
import time
from pathlib import Path

def run_command(command, cwd=None, background=False):
    """Run a command and handle errors."""
    try:
        if background:
            subprocess.Popen(command, shell=True, cwd=cwd)
            return True
        else:
            result = subprocess.run(command, shell=True, check=True, cwd=cwd, capture_output=True, text=True)
            return result.stdout
    except subprocess.CalledProcessError as e:
        print(f"Error: {e.stderr}")
        return None

def start_backend():
    """Start the backend server."""
    print("Starting backend server...")
    run_command("python run.py", cwd="backend", background=True)
    time.sleep(2)  # Give the server time to start
    print("Backend server started on http://localhost:8000")

def start_frontend():
    """Start the frontend development server."""
    print("Starting frontend development server...")
    run_command("npm run dev", cwd="frontend", background=True)
    time.sleep(2)  # Give the server time to start
    print("Frontend development server started on http://localhost:3000")

def main():
    """Main startup function."""
    print("PrefSense AI Development Server")
    print("=" * 40)
    
    # Check if we're in the right directory
    if not os.path.exists("backend") or not os.path.exists("frontend"):
        print("Error: Please run this script from the project root directory")
        sys.exit(1)
    
    # Start backend
    start_backend()
    
    # Start frontend
    start_frontend()
    
    print("\nBoth servers are running!")
    print("You can now access the application at http://localhost:3000")
    print("Press Ctrl+C to stop both servers")

if __name__ == "__main__":
    try:
        main()
        # Keep the script running
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\nShutting down servers...")
        sys.exit(0)
