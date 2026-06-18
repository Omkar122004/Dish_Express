from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from .. import models, schemas
from ..database import SessionLocal
from ..hashing import Hash

router = APIRouter(prefix="/user", tags=["User"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/")
def create_user(request: schemas.User, db: Session = Depends(get_db)):

    user = models.User(name=request.name,email=request.email,password=Hash.bcrypt(request.password))

    db.add(user)
    db.commit()
    db.refresh(user)

    return user


@router.post("/login")
def login(request: schemas.Login, db: Session = Depends(get_db)):

    user = db.query(models.User).filter(models.User.email == request.email).first()

    if not user:
        raise HTTPException(404, "User not found")

    if not Hash.verify(request.password, user.password):
        raise HTTPException(400, "Incorrect password")

    return {"message": "Login success", "user_id": user.id}