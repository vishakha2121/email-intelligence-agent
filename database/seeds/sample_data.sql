


-- Insert test users
INSERT INTO users (email, created_at) 
VALUES ('test@example.com', datetime('now'));

-- Insert test emails
INSERT INTO emails (gmail_message_id, from_email, subject, body_text, received_at, intent, confidence_score, status, user_id)
VALUES 
  ('msg_001', 'john@example.com', 'Meeting Request for Tomorrow', 
   'Hi, can we schedule a meeting tomorrow to discuss the project? Let me know your availability.', 
   datetime('now', '-2 days'), 'meeting_request', 0.92, 'new', 1),
  
  ('msg_002', 'sarah@example.com', 'Question about the API documentation',
   'I was going through your API docs and have a question about authentication. Could you explain how to get the access token?',
   datetime('now', '-1 day'), 'question', 0.88, 'new', 1),
  
  ('msg_003', 'mike@example.com', 'Task: Please review the PR',
   'Could you please review pull request #123 when you get a chance? It needs your approval before merging.',
   datetime('now', '-3 hours'), 'task_assignment', 0.85, 'new', 1),
  
  ('msg_004', 'info@newsletter.com', 'Special Offer Just For You',
   'Get 50% off on our premium plan! Limited time offer. Click here to claim your discount.',
   datetime('now', '-5 hours'), 'spam', 0.95, 'ignored', 1);

-- Insert test drafts
INSERT INTO drafts (email_id, generated_reply, intent_used, status, created_at)
VALUES 
  (1, 'Hi John,\n\nI am available tomorrow at 2 PM for the meeting. Does that work for you?\n\nBest regards,\nAI Email Agent', 
   'meeting_request', 'pending', datetime('now', '-1 day')),
  
  (2, 'Hi Sarah,\n\nThank you for your question. To get the access token, you need to send a POST request to /api/auth/token with your credentials.\n\nLet me know if you need more help.\n\nBest regards,\nAI Email Agent',
   'question', 'pending', datetime('now', '-12 hours'));

-- Insert approval logs
INSERT INTO approvals_log (draft_id, action, user_id, timestamp, ip_address)
VALUES 
  (1, 'approve', 1, datetime('now', '-1 day'), '127.0.0.1');