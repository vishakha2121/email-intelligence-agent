import time
from collections import deque
from ..config import settings

class RateLimiter:
    def __init__(self):
        self.requests = deque()
        self.max_requests = settings.MAX_REQUESTS_PER_MINUTE
        self.time_window = 60  # seconds
    
    def can_make_request(self) -> bool:
        """Check if request is allowed"""
        now = time.time()
        
        # Remove old requests
        while self.requests and self.requests[0] < now - self.time_window:
            self.requests.popleft()
        
        # Check limit
        if len(self.requests) < self.max_requests:
            self.requests.append(now)
            return True
        return False
    
    def get_wait_time(self) -> int:
        """Get seconds to wait"""
        if not self.requests:
            return 0
        oldest = self.requests[0]
        wait_time = self.time_window - (time.time() - oldest)
        return max(0, int(wait_time))