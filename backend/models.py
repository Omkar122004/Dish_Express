from .database import Base
from sqlalchemy import Column, Integer, String,ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy import Boolean


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String)
    email = Column(String, unique=True)
    mobile = Column(String)

    password = Column(String)

    is_verified = Column(Boolean, default=False)




from sqlalchemy import DateTime
from datetime import datetime

class OTP(Base):
    __tablename__ = "otp"

    id = Column(Integer, primary_key=True)

    email = Column(String)

    otp = Column(String)

    purpose = Column(String)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )





from sqlalchemy import  Float


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    description = Column(String)
    state = Column(String)
    category = Column(String)
    actual_price = Column(Float)
    discounted_price = Column(Float)
    image = Column(String)  # store image path


class Address(Base):
    __tablename__ = "addresses"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    full_name = Column(String(100))
    mobile = Column(String(15))

    address_line = Column(String(255))
    city = Column(String(100))
    state = Column(String(100))
    pincode = Column(String(10))


    user = relationship("User")
    



# Admin 
class Admin(Base):
    __tablename__ = "admins"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String)
    email = Column(String, unique=True)

    password = Column(String)




class Category(Base):
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    image = Column(String)




class ProductLike(Base):
    __tablename__ = "product_likes"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))
    product_id = Column(Integer, ForeignKey("products.id"))

    user = relationship("User")
    product = relationship("Product")


class Cart(Base):
    __tablename__ = "cart"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=False)
    product_id = Column(Integer, ForeignKey("products.id"))
    quantity = Column(Integer, default=1)

    product = relationship("Product")