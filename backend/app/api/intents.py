from fastapi import APIRouter, HTTPException
from ..services.intent_classifier import IntentClassifier
from ..schemas import IntentDetectionRequest, IntentDetectionResponse

router = APIRouter()

@router.post("/detect", response_model=IntentDetectionResponse)
async def detect_intent(request: IntentDetectionRequest):
    """Detect intent from email content"""
    try:
        classifier = IntentClassifier()
        result = classifier.detect_intent(
            request.email_subject,
            request.email_body,
            request.from_email
        )
        return IntentDetectionResponse(**result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))