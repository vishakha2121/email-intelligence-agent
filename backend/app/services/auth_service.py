from ..config import settings
import jwt
from datetime import datetime, timedelta
import logging

logger = logging.getLogger(__name__)

class AuthService:
    @staticmethod
    def create_token(user_email: str) -> str:
        """Create JWT token for user"""
        payload = {
            "email": user_email,
            "exp": datetime.utcnow() + timedelta(days=1)
        }
        return jwt.encode(payload, settings.SECRET_KEY, algorithm="HS256")
    
    @staticmethod
    def verify_token(token: str) -> dict:
        """Verify JWT token"""
        try:
            payload = jwt.decode(token, settings.SECRET_KEY, algorithms=["HS256"])
            return payload
        except jwt.ExpiredSignatureError:
            logger.error("Token expired")
            return None
        except jwt.InvalidTokenError:
            logger.error("Invalid token")
            return None