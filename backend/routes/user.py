from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

import random
from .. import models, schemas


from ..database import SessionLocal
from ..hashing import Hash
from ..email_utils import send_otp

router = APIRouter(
    prefix="/user",
    tags=["User"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# Register User
@router.post("/")
def create_user(
    request: schemas.User,
    db: Session = Depends(get_db)
):

    existing_user = db.query(models.User).filter(
        models.User.email == request.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    user = models.User(
        name=request.name,
        email=request.email,
        mobile=request.mobile,
        password=Hash.bcrypt(request.password),
        is_verified=True
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    return {
        "message": "User registered successfully"
    }


# Login User
@router.post("/login")
def login(
    request: schemas.Login,
    db: Session = Depends(get_db)
):

    user = db.query(models.User).filter(
        models.User.email == request.email
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if not Hash.verify(
        request.password,
        user.password
    ):
        raise HTTPException(
            status_code=400,
            detail="Incorrect password"
        )

    return {
        "message": "Login successful",
        "user_id": user.id
    }


@router.post("/forgot-password")
async def forgot_password(
    request: schemas.ForgotPassword,
    db: Session = Depends(get_db)
):

    user = db.query(models.User).filter(
        models.User.email == request.email
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="Email not found"
        )

    otp = str(random.randint(100000, 999999))

    otp_record = models.OTP(
        email=request.email,
        otp=otp,
        purpose="reset_password"
    )

    db.add(otp_record)
    db.commit()

    await send_otp(
        request.email,
        otp
    )

    return {
        "message": "OTP sent successfully"
    }


# Reset Password
@router.put("/reset-password")
def reset_password(
    request: schemas.ResetPassword,
    db: Session = Depends(get_db)
):

    user = db.query(models.User).filter(
        models.User.email == request.email
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if Hash.verify(
        request.new_password,
        user.password
    ):
        raise HTTPException(
            status_code=400,
            detail="New password cannot be the same as your current password"
        )

    user.password = Hash.bcrypt(
        request.new_password
    )

    db.commit()

    return {
        "message": "Password updated successfully"
    }





@router.post("/send-otp")
async def send_otp_api(
    request: schemas.SendOTP,
    db: Session = Depends(get_db)
):

    otp = str(random.randint(100000, 999999))

    otp_record = models.OTP(
        email=request.email,
        otp=otp,
        purpose="verification"
    )

    db.add(otp_record)
    db.commit()

    await send_otp(
        request.email,
        otp
    )

    return {
        "message": "OTP sent successfully"
    }

@router.post("/verify-otp")
def verify_otp(
    request: schemas.VerifyOTP,
    db: Session = Depends(get_db)
):

    otp_record = db.query(models.OTP).filter(
        models.OTP.email == request.email,
        models.OTP.otp == request.otp
    ).first()

    if not otp_record:
        raise HTTPException(
            status_code=400,
            detail="Invalid OTP"
        )

    db.delete(otp_record)
    db.commit()

    return {
        "message": "OTP verified successfully"
    }