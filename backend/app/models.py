from sqlalchemy import Column, Integer, String, Text, DateTime, Float, ForeignKey, Enum
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from .database import Base
import enum

class IntentEnum(str, enum.Enum):
    MEETING_REQUEST = "meeting_request"
    QUESTION = "question"
    TASK_ASSIGNMENT = "task_assignment"
    INFORMATION_REQUEST = "information_request"
    SPAM = "spam"
    OTHER = "other"

class EmailStatusEnum(str, enum.Enum):
    NEW = "new"
    PROCESSED = "processed"
    IGNORED = "ignored"

class DraftStatusEnum(str, enum.Enum):
    PENDING = "pending"
    APPROVED = "approved"
    REJECTED = "rejected"
    SENT = "sent"

class ActionEnum(str, enum.Enum):
    APPROVE = "approve"
    REJECT = "reject"
    EDIT = "edit"

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True)
    email = Column(String(255), unique=True, nullable=False)
    gmail_token = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    emails = relationship("Email", back_populates="user")
    approvals = relationship("ApprovalLog", back_populates="user")

class Email(Base):
    __tablename__ = "emails"
    
    id = Column(Integer, primary_key=True)
    gmail_message_id = Column(String(255), unique=True, nullable=False)
    from_email = Column(String(255), nullable=False)
    subject = Column(String(500))
    body_text = Column(Text)
    received_at = Column(DateTime(timezone=True))
    intent = Column(Enum(IntentEnum), default=IntentEnum.OTHER)
    confidence_score = Column(Float, default=0.0)
    status = Column(Enum(EmailStatusEnum), default=EmailStatusEnum.NEW)
    user_id = Column(Integer, ForeignKey("users.id"))
    
    # Relationships
    user = relationship("User", back_populates="emails")
    draft = relationship("Draft", back_populates="email", uselist=False)

class Draft(Base):
    __tablename__ = "drafts"
    
    id = Column(Integer, primary_key=True)
    email_id = Column(Integer, ForeignKey("emails.id"), unique=True)
    generated_reply = Column(Text)
    intent_used = Column(Enum(IntentEnum))
    status = Column(Enum(DraftStatusEnum), default=DraftStatusEnum.PENDING)
    approved_by_user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    approved_at = Column(DateTime(timezone=True), nullable=True)
    edited_reply = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    email = relationship("Email", back_populates="draft")
    approver = relationship("User", foreign_keys=[approved_by_user_id])

class ApprovalLog(Base):
    __tablename__ = "approvals_log"
    
    id = Column(Integer, primary_key=True)
    draft_id = Column(Integer, ForeignKey("drafts.id"))
    action = Column(Enum(ActionEnum))
    user_id = Column(Integer, ForeignKey("users.id"))
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
    ip_address = Column(String(50), nullable=True)
    
    # Relationships
    user = relationship("User", back_populates="approvals")