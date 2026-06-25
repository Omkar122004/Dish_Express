from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from .. import models, schemas
from ..database import SessionLocal

router = APIRouter(prefix="/address", tags=["Address"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/{user_id}")
def add_address(
    user_id: int,
    request: schemas.AddressCreate,
    db: Session = Depends(get_db)
):

    count = db.query(models.Address).filter(models.Address.user_id == user_id).count()

    if count >= 5:
        raise HTTPException(400, "Max 5 addresses allowed")

    address = models.Address(
        user_id=user_id,
        full_name=request.full_name,
        mobile=request.mobile,
        address_line=request.address_line,
        city=request.city,
        state=request.state,
        pincode=request.pincode
    )

    db.add(address)
    db.commit()
    db.refresh(address)

    return address


@router.get("/{user_id}")
def get_addresses(user_id: int, db: Session = Depends(get_db)):

    return db.query(models.Address).filter(models.Address.user_id == user_id).all()


@router.delete("/{address_id}")
def delete_address(address_id: int, db: Session = Depends(get_db)):

    addr = db.query(models.Address).filter(models.Address.id == address_id).first()

    if not addr:
        raise HTTPException(404, "Not found")

    db.delete(addr)
    db.commit()

    return {"message": "Address deleted successfully"}