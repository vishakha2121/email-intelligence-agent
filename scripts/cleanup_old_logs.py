#!/usr/bin/env python
"""
Clean up old logs and database records
Run this periodically to maintain database size
"""

import sys
import os
from datetime import datetime, timedelta

sys.path.append(os.path.join(os.path.dirname(__file__), '../backend'))

from app.database import SessionLocal
from app.models import ApprovalLog, Email

def cleanup_old_logs(days_to_keep=30):
    """Delete logs older than specified days"""
    db = SessionLocal()
    
    try:
        cutoff_date = datetime.now() - timedelta(days=days_to_keep)
        
        # Delete old approval logs
        old_logs = db.query(ApprovalLog).filter(
            ApprovalLog.timestamp < cutoff_date
        ).delete()
        
        # Delete old emails (optional - commented for safety)
        # old_emails = db.query(Email).filter(
        #     Email.received_at < cutoff_date
        # ).delete()
        
        db.commit()
        
        print(f"✓ Deleted {old_logs} approval logs older than {days_to_keep} days")
        # print(f"✓ Deleted {old_emails} emails older than {days_to_keep} days")
        
        return True
        
    except Exception as e:
        print(f"❌ Cleanup failed: {str(e)}")
        db.rollback()
        return False
    finally:
        db.close()

def cleanup_log_files(log_dir="logs", days_to_keep=7):
    """Clean up old log files"""
    import glob
    
    if not os.path.exists(log_dir):
        print(f"Log directory {log_dir} not found")
        return
    
    cutoff_date = datetime.now() - timedelta(days=days_to_keep)
    
    log_files = glob.glob(f"{log_dir}/*.log")
    deleted_count = 0
    
    for log_file in log_files:
        file_mtime = datetime.fromtimestamp(os.path.getmtime(log_file))
        if file_mtime < cutoff_date:
            os.remove(log_file)
            deleted_count += 1
            print(f"  Deleted: {log_file}")
    
    print(f"✓ Deleted {deleted_count} old log files")

if __name__ == "__main__":
    print("=" * 50)
    print("Cleanup Utility")
    print("=" * 50)
    
    # Clean database logs
    days = int(input("Delete logs older than (days) [30]: ") or 30)
    cleanup_old_logs(days)
    
    # Clean log files
    print("\nCleaning log files...")
    cleanup_log_files()
    
    print("\n✅ Cleanup completed!")