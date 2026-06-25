from fastapi import APIRouter, Depends, HTTPException,UploadFile,File,Form
from sqlalchemy.orm import Session

import shutil, os, uuid

from .. import models, schemas

from ..database import SessionLocal



from pathlib import Path


# backend folder
BASE_DIR = Path(__file__).resolve().parent.parent

# backend/uploads
UPLOAD_DIR = BASE_DIR / "uploads"

# Create uploads folder if it doesn't exist
os.makedirs(UPLOAD_DIR, exist_ok=True)

router = APIRouter(
    prefix="/category",
    tags=["Category"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/")
def create_category(
    name: str = Form(...),
    image: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    existing = db.query(models.Category).filter(
        models.Category.name == name
    ).first()

    if existing:
        raise HTTPException(
            status_code=400,
            detail="Category already exists"
        )

    ext = image.filename.split(".")[-1]

    filename = f"{uuid.uuid4()}.{ext}"

    image_path = UPLOAD_DIR / filename

    with open(image_path, "wb") as buffer:
        shutil.copyfileobj(
            image.file,
            buffer
        )

    category = models.Category(
        name=name,
        image=filename
    )

    db.add(category)
    db.commit()
    db.refresh(category)

    return {
        "message": "Category Added Successfully"
    }

@router.get("/")
def get_categories(
    db: Session = Depends(get_db)
):
    categories = db.query(models.Category).all()

    return [
        {
            "id": c.id,
            "name": c.name,
            "image": c.image
        }
        for c in categories
    ]

@router.delete("/{id}")
def delete_category(
    id: int,
    db: Session = Depends(get_db)
):

    category = db.query(
        models.Category
    ).filter(
        models.Category.id == id
    ).first()

    if not category:
        raise HTTPException(
            status_code=404,
            detail="Category not found"
        )

    db.delete(category)
    db.commit()

    return {
        "message": "Category deleted"
    }


@router.put("/{id}")
def update_category(
    id: int,
    name: str = Form(...),
    image: UploadFile = File(None),
    db: Session = Depends(get_db)
):
    category = db.query(
        models.Category
    ).filter(
        models.Category.id == id
    ).first()

    if not category:
        raise HTTPException(
            status_code=404,
            detail="Category not found"
        )

    category.name = name

    if image:
        ext = image.filename.split(".")[-1]

        filename = f"{uuid.uuid4()}.{ext}"

        image_path = UPLOAD_DIR / filename

        with open(image_path, "wb") as buffer:
            shutil.copyfileobj(
                image.file,
                buffer
            )

        category.image = filename

    db.commit()
    db.refresh(category)

    return {
        "message": "Category Updated Successfully"
    }