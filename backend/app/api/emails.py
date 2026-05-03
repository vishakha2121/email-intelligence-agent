from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..services.gmail_service import GmailService
from ..services.intent_classifier import IntentClassifier
from ..models import Email, User
from ..schemas import EmailResponse
from ..config import settings
import logging

router = APIRouter()
logger = logging.getLogger(__name__)

@router.get("/unread", response_model=List[dict])
async def fetch_unread_emails(
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db)
):
    """Fetch unread emails from Gmail"""
    try:
        gmail_service = GmailService()
        emails = gmail_service.fetch_unread_emails(max_results=settings.MAX_EMAILS_PER_BATCH)
        
        # Process emails in background
        for email_data in emails:
            background_tasks.add_task(process_email, email_data, db)
        
        return {"message": f"Fetched {len(emails)} emails", "emails": emails}
    except Exception as e:
        logger.error(f"Error fetching emails: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/", response_model=List[EmailResponse])
async def get_all_emails(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """Get all emails from database"""
    emails = db.query(Email).offset(skip).limit(limit).all()
    return emails

@router.get("/{email_id}", response_model=EmailResponse)
async def get_email(email_id: int, db: Session = Depends(get_db)):
    """Get single email by ID"""
    email = db.query(Email).filter(Email.id == email_id).first()
    if not email:
        raise HTTPException(status_code=404, detail="Email not found")
    return email

async def process_email(email_data: dict, db: Session):
    """Process email in background"""
    try:
        # Save to database
        email = Email(
            gmail_message_id=email_data['id'],
            from_email=email_data['from'],
            subject=email_data['subject'],
            body_text=email_data['body'],
            received_at=email_data['received_at']
        )
        db.add(email)
        db.commit()
        
        # Detect intent
        classifier = IntentClassifier()
        intent_result = classifier.detect_intent(
            email_data['subject'],
            email_data['body'],
            email_data['from']
        )
        
        # Update email with intent
        email.intent = intent_result['intent']
        email.confidence_score = intent_result['confidence']
        db.commit()
        
        logger.info(f"Processed email {email.id} with intent {intent_result['intent']}")
    except Exception as e:
        logger.error(f"Error processing email: {str(e)}")