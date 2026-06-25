from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException
from sqlalchemy.orm import Session

import shutil, os, uuid

from .. import models
from ..database import SessionLocal

router = APIRouter(prefix="/product", tags=["Product"])

from pathlib import Path


# backend folder
BASE_DIR = Path(__file__).resolve().parent.parent

# backend/uploads
UPLOAD_DIR = BASE_DIR / "uploads"

# Create uploads folder if it doesn't exist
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
    state: str = Form(...),
    category: str = Form(...),
    actual_price: float = Form(...),
    discounted_price: float = Form(...),
    image: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    ext = image.filename.split(".")[-1]
    filename = f"{uuid.uuid4()}.{ext}"
    image_path = UPLOAD_DIR / filename

    with open(image_path, "wb") as buffer:shutil.copyfileobj(image.file, buffer)

    product = models.Product(
        name=name,
        description=description,
        state=state,
        category=category,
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
            "state": p.state,
            "category": p.category,
            "actual_price": p.actual_price,
            "discounted_price": p.discounted_price,
            "image_url": f"/uploads/{p.image}"
        }
        for p in products
    ]


@router.get("/category/{category_name}")
def get_products_by_category(
    category_name: str,
    db: Session = Depends(get_db)
):

    products = db.query(
        models.Product
    ).filter(
        models.Product.category == category_name
    ).all()

    return [
        {
            "id": p.id,
            "name": p.name,
            "description": p.description,
            "state": p.state,
            "category": p.category,
            "actual_price": p.actual_price,
            "discounted_price": p.discounted_price,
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



@router.put("/{id}")
def update_product(
    id: int,
    name: str = Form(...),
    description: str = Form(...),
    state: str = Form(...),
    category: str = Form(...),
    actual_price: float = Form(...),
    discounted_price: float = Form(...),
    image: UploadFile = File(None),
    db: Session = Depends(get_db)
):

    product = db.query(models.Product).filter(
        models.Product.id == id
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    product.name = name
    product.description = description
    product.state = state
    product.category = category
    product.actual_price = actual_price
    product.discounted_price = discounted_price

    if image:
        ext = image.filename.split(".")[-1]
        filename = f"{uuid.uuid4()}.{ext}"

        image_path = UPLOAD_DIR / filename

        with open(image_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)

        product.image = filename

    db.commit()
    db.refresh(product)

    return {
        "message": "Product Updated Successfully"
    }




@router.delete("/{id}")
def delete_product(
    id: int,
    db: Session = Depends(get_db)
):
    product = db.query(models.Product).filter(
        models.Product.id == id
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    db.delete(product)
    db.commit()

    return {
        "message": "Product Deleted Successfully"
    }




@router.get("/category/{category_name}")
def get_products_by_category(
    category_name: str,
    db: Session = Depends(get_db)
):
    products = (
        db.query(models.Product)
        .filter(models.Product.category == category_name)
        .all()
    )

    return products