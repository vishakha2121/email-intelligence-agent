import os
import pickle
import base64
from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build
from email.mime.text import MIMEText
from ..config import settings
import logging

logger = logging.getLogger(__name__)

class GmailService:
    def __init__(self):
        self.creds = None
        self.service = None
        self.authenticate()
    
    def authenticate(self):
        """Authenticate with Gmail API"""
        token_file = settings.GMAIL_TOKEN_FILE
        creds_file = settings.GMAIL_CREDENTIALS_FILE
        
        # Load existing token
        if os.path.exists(token_file):
            with open(token_file, 'rb') as token:
                self.creds = pickle.load(token)
        
        # Refresh or get new credentials
        if not self.creds or not self.creds.valid:
            if self.creds and self.creds.expired and self.creds.refresh_token:
                self.creds.refresh(Request())
            else:
                if not os.path.exists(creds_file):
                    raise FileNotFoundError(f"Credentials file not found: {creds_file}")
                flow = InstalledAppFlow.from_client_secrets_file(creds_file, settings.GMAIL_SCOPES)
                self.creds = flow.run_local_server(port=0)
            
            # Save token
            with open(token_file, 'wb') as token:
                pickle.dump(self.creds, token)
        
        self.service = build('gmail', 'v1', credentials=self.creds)
        logger.info("Gmail API authenticated successfully")
    
    def fetch_unread_emails(self, max_results=10):
        """Fetch unread emails from Gmail"""
        try:
            # Query for unread emails
            results = self.service.users().messages().list(
                userId='me',
                labelIds=['INBOX'],
                q='is:unread',
                maxResults=max_results
            ).execute()
            
            messages = results.get('messages', [])
            emails = []
            
            for message in messages:
                msg = self.service.users().messages().get(
                    userId='me',
                    id=message['id'],
                    format='full'
                ).execute()
                
                # Parse email
                email_data = self._parse_email(msg)
                emails.append(email_data)
                
                # Mark as read
                self.service.users().messages().modify(
                    userId='me',
                    id=message['id'],
                    body={'removeLabelIds': ['UNREAD']}
                ).execute()
            
            logger.info(f"Fetched {len(emails)} unread emails")
            return emails
            
        except Exception as e:
            logger.error(f"Error fetching emails: {str(e)}")
            return []
    
    def send_reply(self, original_message_id, reply_body, to_email):
        """Send a reply to an email"""
        try:
            # Create message
            message = MIMEText(reply_body)
            message['to'] = to_email
            message['subject'] = f"Re: Your email"
            message['In-Reply-To'] = original_message_id
            message['References'] = original_message_id
            
            # Encode message
            raw_message = base64.urlsafe_b64encode(message.as_bytes()).decode('utf-8')
            
            # Send
            self.service.users().messages().send(
                userId='me',
                body={'raw': raw_message}
            ).execute()
            
            logger.info(f"Reply sent to {to_email}")
            return True
            
        except Exception as e:
            logger.error(f"Error sending reply: {str(e)}")
            return False
    
    def _parse_email(self, msg):
        """Parse email message"""
        headers = msg['payload']['headers']
        
        # Extract headers
        subject = ''
        from_email = ''
        for header in headers:
            if header['name'] == 'Subject':
                subject = header['value']
            if header['name'] == 'From':
                from_email = header['value']
        
        # Extract body
        body = self._get_email_body(msg['payload'])
        
        return {
            'id': msg['id'],
            'subject': subject,
            'from': from_email,
            'body': body,
            'received_at': msg.get('internalDate', '')
        }
    
    def _get_email_body(self, payload):
        """Extract body text from email payload"""
        body = ""
        
        if 'parts' in payload:
            for part in payload['parts']:
                if part['mimeType'] == 'text/plain':
                    if 'data' in part['body']:
                        body = base64.urlsafe_b64decode(part['body']['data']).decode('utf-8')
                        break
                elif 'parts' in part:
                    body = self._get_email_body(part)
        else:
            if 'data' in payload['body']:
                body = base64.urlsafe_b64decode(payload['body']['data']).decode('utf-8')
        
        return body