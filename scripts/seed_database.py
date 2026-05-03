#!/usr/bin/env python
"""
Seed database with sample data for development and testing
"""

import sys
import os
from datetime import datetime, timedelta

sys.path.append(os.path.join(os.path.dirname(__file__), '../backend'))

from app.database import SessionLocal, engine
from app.models import Base, User, Email, Draft, ApprovalLog
from app.models import IntentEnum, EmailStatusEnum, DraftStatusEnum, ActionEnum

def seed_database():
    """Populate database with sample data"""
    db = SessionLocal()
    
    try:
        # Create tables if not exists
        Base.metadata.create_all(bind=engine)
        
        # Check if already seeded
        existing_user = db.query(User).first()
        if existing_user:
            response = input("Database already has data. Re-seed? (y/n): ")
            if response.lower() != 'y':
                print("Seeding cancelled")
                return
        
        # Create test user
        user = User(
            email="test@example.com",
            created_at=datetime.now()
        )
        db.add(user)
        db.commit()
        
        print(f"✓ Created test user: {user.email}")
        
        # Create sample emails
        sample_emails = [
            {
                "gmail_message_id": "sample_msg_001",
                "from_email": "john@example.com",
                "subject": "Meeting Request for Project Review",
                "body_text": "Hi team, can we schedule a meeting tomorrow to review the project? Please let me know your availability.",
                "received_at": datetime.now() - timedelta(days=2),
                "intent": IntentEnum.MEETING_REQUEST,
                "confidence_score": 0.92,
                "status": EmailStatusEnum.PROCESSED,
                "user_id": user.id
            },
            {
                "gmail_message_id": "sample_msg_002",
                "from_email": "sarah@example.com",
                "subject": "Question about API Authentication",
                "body_text": "I'm trying to integrate your API but getting 401 errors. How do I generate an access token?",
                "received_at": datetime.now() - timedelta(days=1),
                "intent": IntentEnum.QUESTION,
                "confidence_score": 0.88,
                "status": EmailStatusEnum.PROCESSED,
                "user_id": user.id
            },
            {
                "gmail_message_id": "sample_msg_003",
                "from_email": "mike@example.com",
                "subject": "Please review pull request #123",
                "body_text": "Could you please review my PR when you have a moment? It's ready for merge.",
                "received_at": datetime.now() - timedelta(hours=12),
                "intent": IntentEnum.TASK_ASSIGNMENT,
                "confidence_score": 0.85,
                "status": EmailStatusEnum.NEW,
                "user_id": user.id
            }
        ]
        
        for email_data in sample_emails:
            email = Email(**email_data)
            db.add(email)
        
        db.commit()
        print(f"✓ Added {len(sample_emails)} sample emails")
        
        # Create sample drafts
        emails = db.query(Email).all()
        
        sample_drafts = [
            {
                "email_id": emails[0].id,
                "generated_reply": "Hi John,\n\nI am available tomorrow at 2 PM for the meeting. Does that work for you?\n\nBest regards,\nAI Email Agent",
                "intent_used": IntentEnum.MEETING_REQUEST,
                "status": DraftStatusEnum.APPROVED,
                "created_at": datetime.now() - timedelta(days=1)
            },
            {
                "email_id": emails[1].id,
                "generated_reply": "Hi Sarah,\n\nThank you for your question. To get an access token, send a POST request to /api/auth/token with your credentials.\n\nBest regards,\nAI Email Agent",
                "intent_used": IntentEnum.QUESTION,
                "status": DraftStatusEnum.PENDING,
                "created_at": datetime.now() - timedelta(hours=6)
            }
        ]
        
        for draft_data in sample_drafts:
            draft = Draft(**draft_data)
            db.add(draft)
        
        db.commit()
        print(f"✓ Added {len(sample_drafts)} sample drafts")
        
        # Create sample approval logs
        approved_draft = db.query(Draft).filter(Draft.status == DraftStatusEnum.APPROVED).first()
        if approved_draft:
            log = ApprovalLog(
                draft_id=approved_draft.id,
                action=ActionEnum.APPROVE,
                user_id=user.id,
                timestamp=datetime.now() - timedelta(days=1),
                ip_address="127.0.0.1"
            )
            db.add(log)
            db.commit()
            print("✓ Added sample approval log")
        
        print("\n✅ Database seeding completed successfully!")
        
    except Exception as e:
        print(f"❌ Error seeding database: {str(e)}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    print("=" * 50)
    print("Database Seeder")
    print("=" * 50)
    seed_database()