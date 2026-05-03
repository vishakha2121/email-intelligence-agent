from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..services.draft_generator import DraftGenerator
from ..models import Email, Draft
from ..schemas import DraftResponse, DraftCreate
import logging

router = APIRouter()
logger = logging.getLogger(__name__)

@router.post("/generate/{email_id}", response_model=DraftResponse)
async def generate_draft(email_id: int, db: Session = Depends(get_db)):
    """Generate a draft reply for an email"""
    # Get email
    email = db.query(Email).filter(Email.id == email_id).first()
    if not email:
        raise HTTPException(status_code=404, detail="Email not found")
    
    # Check if draft already exists
    existing_draft = db.query(Draft).filter(Draft.email_id == email_id).first()
    if existing_draft:
        return existing_draft
    
    # Generate draft
    draft_gen = DraftGenerator()
    draft_reply = draft_gen.generate_draft(
        email.subject,
        email.body_text,
        email.from_email,
        email.intent
    )
    
    # Save draft
    draft = Draft(
        email_id=email_id,
        generated_reply=draft_reply['reply'],
        intent_used=email.intent
    )
    db.add(draft)
    db.commit()
    db.refresh(draft)
    
    return draft

@router.get("/pending", response_model=List[DraftResponse])
async def get_pending_drafts(db: Session = Depends(get_db)):
    """Get all pending drafts awaiting approval"""
    drafts = db.query(Draft).filter(Draft.status == "pending").all()
    return drafts

@router.get("/{draft_id}", response_model=DraftResponse)
async def get_draft(draft_id: int, db: Session = Depends(get_db)):
    """Get single draft by ID"""
    draft = db.query(Draft).filter(Draft.id == draft_id).first()
    if not draft:
        raise HTTPException(status_code=404, detail="Draft not found")
    return draft