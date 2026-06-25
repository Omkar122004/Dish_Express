from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from .. import models, schemas

from ..database import SessionLocal
from ..hashing import Hash

router = APIRouter(
    prefix="/admin",
    tags=["Admin"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/login")
def admin_login(
    request: schemas.AdminLogin,
    db: Session = Depends(get_db)
):

    admin = db.query(models.Admin).filter(
        models.Admin.email == request.email
    ).first()

    if not admin:
        raise HTTPException(
            status_code=404,
            detail="Admin not found"
        )

    if not Hash.verify(
        request.password,
        admin.password
    ):
        raise HTTPException(
            status_code=400,
            detail="Incorrect password"
        )

    return {
        "message": "Admin Login Successful",
        "admin_id": admin.id,
        "admin_name": admin.name
    }


