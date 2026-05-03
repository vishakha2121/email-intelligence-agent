import google.generativeai as genai
from ..config import settings
import logging
import json

logger = logging.getLogger(__name__)

class GeminiService:
    def __init__(self):
        if not settings.GEMINI_API_KEY:
            raise ValueError("GEMINI_API_KEY not found in environment variables")
        
        genai.configure(api_key=settings.GEMINI_API_KEY)
        self.model = genai.GenerativeModel(settings.GEMINI_MODEL)
        logger.info("Gemini API initialized successfully")
    
    def classify_intent(self, subject, body, from_email):
        """Classify email intent using Gemini"""
        prompt = f"""
        Analyze this email and classify its intent into one of these categories:
        - meeting_request: Asking to schedule a meeting or call
        - question: Asking for information or clarification
        - task_assignment: Assigning a task or action item
        - information_request: Requesting data or documents
        - spam: Promotional, phishing, or unwanted email
        - other: None of the above
        
        Email Subject: {subject}
        From: {from_email}
        Body: {body[:2000]}
        
        Return ONLY a JSON object with these fields:
        {{
            "intent": "category_name",
            "confidence": 0.0 to 1.0,
            "reasoning": "brief explanation"
        }}
        """
        
        try:
            response = self.model.generate_content(prompt)
            result = json.loads(response.text.strip())
            return result
        except Exception as e:
            logger.error(f"Error classifying intent: {str(e)}")
            return {
                "intent": "other",
                "confidence": 0.5,
                "reasoning": "Error in classification"
            }
    
    def generate_draft_reply(self, subject, body, from_email, intent):
        """Generate a draft reply using Gemini"""
        
        intent_guidance = {
            "meeting_request": "Suggest 2-3 available time slots and ask for confirmation",
            "question": "Answer the question clearly and ask if more information is needed",
            "task_assignment": "Acknowledge the task, set expectations, and ask for clarifications",
            "information_request": "Provide the requested information or explain when it will be available",
            "other": "Respond professionally addressing the main points"
        }
        
        guidance = intent_guidance.get(intent, "Respond professionally")
        
        prompt = f"""
        Write a professional email reply for:
        
        Original Email:
        Subject: {subject}
        From: {from_email}
        Body: {body[:2000]}
        
        Detected Intent: {intent}
        Guidance: {guidance}
        
        Requirements:
        - Professional and polite tone
        - Address all key points
        - Keep it concise (100-200 words)
        - Don't use placeholders like [Your Name]
        - Sign as "AI Email Agent"
        
        Return ONLY a JSON object:
        {{
            "reply": "full email reply text",
            "tone": "professional/friendly/formal",
            "key_points": ["point1", "point2"]
        }}
        """
        
        try:
            response = self.model.generate_content(prompt)
            result = json.loads(response.text.strip())
            return result
        except Exception as e:
            logger.error(f"Error generating draft: {str(e)}")
            return {
                "reply": f"Thank you for your email. I have received your message regarding '{subject}'. I will review and get back to you soon.\n\nBest regards,\nAI Email Agent",
                "tone": "professional",
                "key_points": ["Acknowledged receipt"]
            }