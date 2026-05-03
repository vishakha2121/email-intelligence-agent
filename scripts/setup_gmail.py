#!/usr/bin/env python
"""
First-time Gmail authentication setup script
Run this to generate token.pickle file
"""

import os
import sys
import pickle
from google_auth_oauthlib.flow import InstalledAppFlow
from google.auth.transport.requests import Request

# Add backend to path
sys.path.append(os.path.join(os.path.dirname(__file__), '../backend'))
from app.config import settings

def setup_gmail_auth():
    """Setup Gmail authentication"""
    creds = None
    token_file = settings.GMAIL_TOKEN_FILE
    creds_file = settings.GMAIL_CREDENTIALS_FILE
    
    # Check if credentials file exists
    if not os.path.exists(creds_file):
        print(f"❌ Credentials file not found at: {creds_file}")
        print("Please download credentials.json from Google Cloud Console")
        print("Save it to: backend/credentials/credentials.json")
        return False
    
    # Check if token already exists
    if os.path.exists(token_file):
        print(f"✓ Token file already exists at: {token_file}")
        response = input("Do you want to re-authenticate? (y/n): ")
        if response.lower() != 'y':
            return True
    
    # Run OAuth flow
    print("🚀 Starting Gmail OAuth flow...")
    print("A browser window will open for authentication")
    
    try:
        flow = InstalledAppFlow.from_client_secrets_file(
            creds_file, 
            settings.GMAIL_SCOPES
        )
        creds = flow.run_local_server(port=0)
        
        # Save credentials
        with open(token_file, 'wb') as token:
            pickle.dump(creds, token)
        
        print(f"✓ Authentication successful!")
        print(f"✓ Token saved to: {token_file}")
        return True
        
    except Exception as e:
        print(f"❌ Authentication failed: {str(e)}")
        return False

if __name__ == "__main__":
    print("=" * 50)
    print("Gmail API Authentication Setup")
    print("=" * 50)
    
    success = setup_gmail_auth()
    
    if success:
        print("\n✅ Setup complete! You can now use Gmail API.")
    else:
        print("\n❌ Setup failed. Please check the errors above.")