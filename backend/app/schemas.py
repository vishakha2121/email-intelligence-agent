from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional, List
from enum import Enum

class IntentEnum(str, Enum):
    MEETING_REQUEST = "meeting_request"
    QUESTION = "question"
    TASK_ASSIGNMENT = "task_assignment"
    INFORMATION_REQUEST = "information_request"
    SPAM = "spam"
    OTHER = "other"

class DraftStatusEnum(str, Enum):
    PENDING = "pending"
    APPROVED = "approved"
    REJECTED = "rejected"
    SENT = "sent"

# Email Schemas
class EmailBase(BaseModel):
    gmail_message_id: str
    from_email: EmailStr
    subject: Optional[str] = None
    body_text: Optional[str] = None
    received_at: datetime

class EmailCreate(EmailBase):
    pass

class EmailResponse(EmailBase):
    id: int
    intent: IntentEnum
    confidence_score: float
    status: str
    created_at: datetime
    
    class Config:
        from_attributes = True

# Draft Schemas
class DraftBase(BaseModel):
    email_id: int
    generated_reply: str
    intent_used: IntentEnum

class DraftCreate(DraftBase):
    pass

class DraftResponse(DraftBase):
    id: int
    status: DraftStatusEnum
    edited_reply: Optional[str] = None
    created_at: datetime
    approved_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True

# Approval Schemas
class ApprovalRequest(BaseModel):
    draft_id: int
    action: str  # approve, reject, edit
    edited_reply: Optional[str] = None

class ApprovalResponse(BaseModel):
    message: str
    draft_id: int
    action: str
    email_sent: Optional[bool] = None

# Intent Detection Schemas
class IntentDetectionRequest(BaseModel):
    email_subject: str
    email_body: str
    from_email: str

class IntentDetectionResponse(BaseModel):
    intent: IntentEnum
    confidence: float
    reasoning: str

# Draft Generation Schemas
class DraftGenerationRequest(BaseModel):
    email_subject: str
    email_body: str
    from_email: str
    intent: IntentEnum

class DraftGenerationResponse(BaseModel):
    draft_reply: str
    tone: str
    key_points: List[str]