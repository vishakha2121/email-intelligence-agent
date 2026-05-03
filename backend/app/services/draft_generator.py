from .gemini_service import GeminiService
import logging

logger = logging.getLogger(__name__)

class DraftGenerator:
    def __init__(self):
        self.gemini = GeminiService()
    
    def generate_draft(self, subject, body, from_email, intent):
        """Generate draft reply"""
        try:
            result = self.gemini.generate_draft_reply(subject, body, from_email, intent)
            return {
                "reply": result.get("reply", ""),
                "tone": result.get("tone", "professional"),
                "key_points": result.get("key_points", [])
            }
        except Exception as e:
            logger.error(f"Draft generation failed: {str(e)}")
            return {
                "reply": f"Thank you for your email. I have received your message and will respond shortly.\n\nBest regards,\nAI Email Agent",
                "tone": "professional",
                "key_points": ["Acknowledgment sent"]
            }