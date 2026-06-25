from fastapi import APIRouter

router = APIRouter(
    prefix="/user",
    tags=["Authentication"]
)

users = []


@router.post("/")
def register(user: dict):

    users.append(user)

    return {
        "message": "User Registered"
    }


@router.post("/login")
def login(data: dict):

    for user in users:

        if (
            user["email"] == data["email"]
            and user["password"] == data["password"]
        ):
            return {
                "message": "Login Successful",
                "token": "dish_express_token"
            }

    return {
        "message": "Invalid Credentials"
    }