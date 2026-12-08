from fastapi import APIRouter

router = APIRouter()

@router.get("/health")
def health():
    return {"status": "ok", "service": "v-lab-api"}

@router.get("/modules")
def modules():
    return {
        "modules": [
            {"id": "physics", "status": "foundation"},
            {"id": "chemistry", "status": "foundation"},
            {"id": "research", "status": "planned"},
            {"id": "vision", "status": "planned"},
            {"id": "assistant", "status": "planned"},
            {"id": "academy", "status": "planned"}
        ]
    }
