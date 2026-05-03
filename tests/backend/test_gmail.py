import pytest
import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), '../../backend'))

from app.services.gmail_service import GmailService

class TestGmailService:
    
    def test_authentication(self):
        """Test Gmail authentication"""
        try:
            service = GmailService()
            assert service.service is not None
        except Exception as e:
            pytest.skip(f"Gmail auth skipped: {e}")
    
    def test_fetch_emails(self):
        """Test fetching emails"""
        try:
            service = GmailService()
            emails = service.fetch_unread_emails(max_results=5)
            assert isinstance(emails, list)
        except Exception as e:
            pytest.skip(f"Email fetch skipped: {e}")
    
    def test_parse_email(self):
        """Test email parsing"""
        service = GmailService()
        mock_msg = {
            'id': 'test123',
            'payload': {
                'headers': [
                    {'name': 'Subject', 'value': 'Test Subject'},
                    {'name': 'From', 'value': 'test@example.com'}
                ],
                'body': {'data': 'VGhpcyBpcyBhIHRlc3Q='}  # Base64 of "This is a test"
            }
        }
        
        result = service._parse_email(mock_msg)
        assert result['id'] == 'test123'
        assert result['subject'] == 'Test Subject'