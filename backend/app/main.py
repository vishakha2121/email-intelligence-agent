from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .middleware.error_handler import global_exception_handler
from .middleware.cors import setup_cors
from .api import emails, drafts, approvals, intents
from .database import engine, Base
from .config import settings
import logging

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create database tables
Base.metadata.create_all(bind=engine)

# Initialize FastAPI app
app = FastAPI(
    title="Email Intelligence Agent",
    description="Autonomous Email Agent with Gemini AI",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc"
)

# Setup CORS
setup_cors(app)

# Register exception handlers
app.add_exception_handler(Exception, global_exception_handler)

# Register routers
app.include_router(emails.router, prefix="/api/emails", tags=["Emails"])
app.include_router(drafts.router, prefix="/api/drafts", tags=["Drafts"])
app.include_router(approvals.router, prefix="/api/approvals", tags=["Approvals"])
app.include_router(intents.router, prefix="/api/intents", tags=["Intents"])

@app.get("/")
async def root():
    return {
        "message": "Email Intelligence Agent API",
        "version": "1.0.0",
        "status": "running",
        "docs": "/api/docs"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}