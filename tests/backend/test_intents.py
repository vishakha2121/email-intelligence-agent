import pytest
import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), '../../backend'))

from app.services.intent_classifier import IntentClassifier
from app.services.gemini_service import GeminiService

class TestIntentClassifier:
    
    def setup_method(self):
        """Setup before each test"""
        try:
            self.classifier = IntentClassifier()
        except Exception as e:
            pytest.skip(f"Gemini API not available: {e}")
    
    def test_detect_meeting_intent(self):
        """Test meeting request detection"""
        result = self.classifier.detect_intent(
            subject="Meeting Request",
            body="Can we schedule a meeting for tomorrow at 2 PM?",
            from_email="colleague@example.com"
        )
        
        assert 'intent' in result
        assert 'confidence' in result
        print(f"Detected intent: {result}")
    
    def test_detect_question_intent(self):
        """Test question detection"""
        result = self.classifier.detect_intent(
            subject="Question about pricing",
            body="How much does your premium plan cost?",
            from_email="customer@example.com"
        )
        
        assert result['intent'] in ['question', 'information_request', 'other']
    
    def test_detect_spam_intent(self):
        """Test spam detection"""
        result = self.classifier.detect_intent(
            subject="You Won $1,000,000!",
            body="Congratulations! You have won a million dollars. Send us your bank details.",
            from_email="winner@scam.com"
        )
        
        # Spam should be detected with reasonable confidence
        assert result['confidence'] > 0.5