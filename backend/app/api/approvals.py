from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from ..database import get_db
from ..services.gmail_service import GmailService
from ..models import Draft, Email, ApprovalLog, User
from ..schemas import ApprovalRequest, ApprovalResponse
from ..config import settings
from datetime import datetime
import logging

router = APIRouter()
logger = logging.getLogger(__name__)

@router.post("/process", response_model=ApprovalResponse)
async def process_approval(
    request: ApprovalRequest,
    req: Request,
    db: Session = Depends(get_db)
):
    """Process approval/rejection of a draft"""
    # Get draft
    draft = db.query(Draft).filter(Draft.id == request.draft_id).first()
    if not draft:
        raise HTTPException(status_code=404, detail="Draft not found")
    
    # Get email
    email = db.query(Email).filter(Email.id == draft.email_id).first()
    
    # Get or create default user (for practice)
    user = db.query(User).filter(User.email == "practice@example.com").first()
    if not user:
        user = User(email="practice@example.com")
        db.add(user)
        db.commit()
    
    # Log approval action
    log = ApprovalLog(
        draft_id=draft.id,
        action=request.action,
        user_id=user.id,
        ip_address=req.client.host
    )
    db.add(log)
    
    if request.action == "approve":
        # Use edited reply if provided, else original
        reply_to_send = request.edited_reply if request.edited_reply else draft.generated_reply
        
        # Send email
        gmail_service = GmailService()
        success = gmail_service.send_reply(email.gmail_message_id, reply_to_send, email.from_email)
        
        if success:
            draft.status = "sent"
            draft.approved_by_user_id = user.id
            draft.approved_at = datetime.now()
            message = "Draft approved and email sent successfully"
        else:
            raise HTTPException(status_code=500, detail="Failed to send email")
            
    elif request.action == "reject":
        draft.status = "rejected"
        message = "Draft rejected and discarded"
        
    elif request.action == "edit":
        draft.edited_reply = request.edited_reply
        draft.status = "pending"  # Still pending, needs re-review
        message = "Draft edited and saved for review"
        
    else:
        raise HTTPException(status_code=400, detail="Invalid action")
    
    db.commit()
    
    return ApprovalResponse(
        message=message,
        draft_id=draft.id,
        action=request.action,
        email_sent=request.action == "approve"
    )

@router.get("/history/{draft_id}")
async def get_approval_history(draft_id: int, db: Session = Depends(get_db)):
    """Get approval history for a draft"""
    logs = db.query(ApprovalLog).filter(ApprovalLog.draft_id == draft_id).all()
    return logs