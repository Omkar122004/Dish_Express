from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException
from sqlalchemy.orm import Session

import shutil, os, uuid

from .. import models
from ..database import SessionLocal

router = APIRouter(prefix="/product", tags=["Product"])

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/")
def create_product(
    name: str = Form(...),
    description: str = Form(...),
    actual_price: float = Form(...),
    discounted_price: float = Form(...),
    image: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    ext = image.filename.split(".")[-1]
    filename = f"{uuid.uuid4()}.{ext}"
    image_path = os.path.join(UPLOAD_DIR, filename)

    with open(image_path, "wb") as buffer:shutil.copyfileobj(image.file, buffer)

    product = models.Product(
        name=name,
        description=description,
        actual_price=actual_price,
        discounted_price=discounted_price,
        image=filename
    )

    db.add(product)
    db.commit()
    db.refresh(product)

    return product


@router.get("/")
def get_all_products(db: Session = Depends(get_db)):

    products = db.query(models.Product).all()

    return [
        {
            "id": p.id,
            "name": p.name,
            "description": p.description,
            "price": p.discounted_price,
            "image_url": f"/uploads/{p.image}"
        }
        for p in products
    ]


@router.get("/{id}")
def get_product(id: int, db: Session = Depends(get_db)):

    product = db.query(models.Product).filter(models.Product.id == id).first()

    if not product:
        raise HTTPException(404, "Not found")

    return product