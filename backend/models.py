from .database import Base
from sqlalchemy import Column, Integer, String,ForeignKey
from sqlalchemy.orm import relationship


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String)
    password = Column(String)

from sqlalchemy import  Float


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    description = Column(String)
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
    

