from pydantic import BaseModel, ConfigDict


from pydantic import BaseModel, ConfigDict

class User(BaseModel):
    name: str
    email: str
    mobile: str
    password: str

    model_config = ConfigDict(from_attributes=True)


class Login(BaseModel):
    email: str
    password: str





class ProductResponse(BaseModel):
    id: int
    name: str
    description: str
    state: str
    category: str   
    actual_price: float
    discounted_price: float
    image: str

    class Config:
        from_attributes = True


class AddressCreate(BaseModel):
    full_name: str
    mobile: str
    address_line: str
    city: str
    state: str
    pincode: str


class AddressResponse(BaseModel):
    id: int
    user_id: int
    full_name: str
    mobile: str
    address_line: str
    city: str
    state: str
    pincode: str

    class Config:
        from_attributes = True


class ForgotPassword(BaseModel):
    email: str


class ResetPassword(BaseModel):
    email: str
    new_password: str


class SendOTP(BaseModel):
    email: str


class VerifyOTP(BaseModel):
    email: str
    otp: str


class Admin(BaseModel):
    name: str
    email: str
    password: str


class AdminLogin(BaseModel):
    email: str
    password: str

class Category(BaseModel):
    name: str
    