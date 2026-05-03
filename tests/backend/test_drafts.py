import pytest
import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), '../../backend'))

from app.services.draft_generator import DraftGenerator

class TestDraftGenerator:
    
    def setup_method(self):
        try:
            self.generator = DraftGenerator()
        except Exception as e:
            pytest.skip(f"Gemini API not available: {e}")
    
    def test_generate_meeting_reply(self):
        """Test meeting reply generation"""
        result = self.generator.generate_draft(
            subject="Meeting Request",
            body="Can we meet on Friday?",
            from_email="john@example.com",
            intent="meeting_request"
        )
        
        assert 'reply' in result
        assert len(result['reply']) > 20
        assert 'tone' in result
    
    def test_generate_question_reply(self):
        """Test question reply generation"""
        result = self.generator.generate_draft(
            subject="API Documentation Question",
            body="How do I authenticate?",
            from_email="sarah@example.com",
            intent="question"
        )
        
        assert result['reply'] is not None
        assert isinstance(result['key_points'], list)
    
    def test_fallback_reply(self):
        """Test fallback when API fails"""
        # Mock an error case - using invalid intent
        result = self.generator.generate_draft(
            subject="Test",
            body="Test body",
            from_email="test@example.com",
            intent="unknown_intent"
        )
        
        # Should still return a reply
        assert result['reply'] is not None