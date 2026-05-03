from .gemini_service import GeminiService
import logging

logger = logging.getLogger(__name__)

class IntentClassifier:
    def __init__(self):
        self.gemini = GeminiService()
    
    def detect_intent(self, subject, body, from_email):
        """Detect intent from email"""
        try:
            result = self.gemini.classify_intent(subject, body, from_email)
            return {
                "intent": result.get("intent", "other"),
                "confidence": result.get("confidence", 0.5),
                "reasoning": result.get("reasoning", "Classified by Gemini AI")
            }
        except Exception as e:
            logger.error(f"Intent detection failed: {str(e)}")
            return {
                "intent": "other",
                "confidence": 0.5,
                "reasoning": f"Fallback due to error: {str(e)}"
            }