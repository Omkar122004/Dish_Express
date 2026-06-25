


# from fastapi import FastAPI, Depends,HTTPException
# from sqlalchemy.orm import Session

# from . import schemas, models
# from .database import engine, SessionLocal, Base
# from .hashing import Hash

# app = FastAPI()

# # create tables
# Base.metadata.create_all(bind=engine)


# # DB session
# def get_db():
#     db = SessionLocal()
#     try:
#         yield db
#     finally:
#         db.close()


# @app.post("/user")
# def create_user(request: schemas.User, db: Session = Depends(get_db)):

#     new_user = models.User(
#         name=request.name,
#         email=request.email,
#         password=Hash.bcrypt(request.password)
#     )

#     db.add(new_user)
#     db.commit()
#     db.refresh(new_user)

#     return new_user





# @app.post("/login")
# def login(request: schemas.Login, db: Session = Depends(get_db)):

#     user = db.query(models.User).filter(models.User.email == request.email).first()

#     if not user:
#         raise HTTPException(status_code=404, detail="User not found")

#     if not Hash.verify(request.password, user.password):
#         raise HTTPException(status_code=400, detail="Incorrect password")

#     return {"message": "Login successful", "user_id": user.id}



# from fastapi import HTTPException, UploadFile, File, Form
# import shutil
# import os

# UPLOAD_DIR = "uploads"

# if not os.path.exists(UPLOAD_DIR): os.makedirs(UPLOAD_DIR)



# @app.post("/product")
# def create_product(
#     name: str = Form(...),
#     description: str = Form(...),
#     actual_price: float = Form(...),
#     discounted_price: float = Form(...),
#     image: UploadFile = File(...),
#     db: Session = Depends(get_db)
# ):

#     # Save image locally
#     image_path = f"{UPLOAD_DIR}/{image.filename}"

#     with open(image_path, "wb") as buffer:shutil.copyfileobj(image.file, buffer)

#     # Save product info in DB
#     new_product = models.Product(
#         name=name,
#         description=description,
#         actual_price=actual_price,
#         discounted_price=discounted_price,
#         image=image_path
#     )

#     db.add(new_product)
#     db.commit()
#     db.refresh(new_product)

#     return new_product


# from fastapi.staticfiles import StaticFiles

# app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")




# @app.get("/products")
# def get_all_products(db: Session = Depends(get_db)):

#     products = db.query(models.Product).all()

#     result = []

#     for product in products:
#         result.append({
#             "id": product.id,
#             "name": product.name,
#             "description": product.description,
#             "actual_price": product.actual_price,
#             "discounted_price": product.discounted_price,
#             "image_url": f"http://localhost:8000/uploads/{product.image}"
#         })

#     return result


# @app.get("/product/{id}")
# def get_product(id: int, db: Session = Depends(get_db)):

#     product = db.query(models.Product).filter(models.Product.id == id).first()

#     if not product:
#         raise HTTPException(status_code=404,detail="Product not found")
#     return {
#         "id": product.id,
#         "name": product.name,
#         "description": product.description,
#         "actual_price": product.actual_price,
#         "discounted_price": product.discounted_price,
#         "image_url": f"http://localhost:8000/uploads/{product.image}"
#     }



# @app.post("/users/{user_id}/address")
# def add_address(
#     user_id: int,
#     request: schemas.AddressCreate,
#     db: Session = Depends(get_db)
# ):

#     count = db.query(models.Address).filter(
#         models.Address.user_id == user_id
#     ).count()


#     if count >= 5:
#         raise HTTPException(
#             status_code=400,
#             detail="Only 5 addresses allowed"
#         )


#     address = models.Address(
#         user_id=user_id,
#         full_name=request.full_name,
#         mobile=request.mobile,
#         address_line=request.address_line,
#         city=request.city,
#         state=request.state,
#         pincode=request.pincode
#     )


#     db.add(address)
#     db.commit()
#     db.refresh(address)

#     return address


# @app.get("/users/{user_id}/addresses")
# def get_addresses(
#     user_id:int,
#     db:Session = Depends(get_db)
# ):

#     addresses = db.query(models.Address).filter(
#         models.Address.user_id == user_id
#     ).all()


#     return addresses


# @app.delete("/address/{id}")
# def delete_address(
#     id:int,
#     db:Session = Depends(get_db)
# ):

#     address = db.query(models.Address).filter(
#         models.Address.id == id
#     ).first()


#     if not address:
#         raise HTTPException(
#             status_code=404,
#             detail="Address not found"
#         )


#     db.delete(address)
#     db.commit()


#     return {
#         "message":"Address deleted"
#     }

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import Base, engine

from . import models

from fastapi.staticfiles import StaticFiles



from .routes import user, product, address

from .routes import admin

from .routes import category
from .routes import like
from .routes import cart

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

app.include_router(user.router)
app.include_router(product.router)
app.include_router(address.router)
app.include_router(admin.router)
app.include_router(category.router)
app.include_router(like.router)
app.include_router(cart.router)


@app.get("/")
def home():
    return {
        "message": "Dish Express Backend Running"
    }

from pathlib import Path


BASE_DIR = Path(__file__).resolve().parent

UPLOAD_DIR = BASE_DIR / "uploads"

app.mount(
    "/uploads",
    StaticFiles(directory=str(UPLOAD_DIR)),
    name="uploads",
)


