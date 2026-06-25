from fastapi import Header, HTTPException


def verify_token(
    authorization: str = Header(None)
):

    if authorization is None:
        raise HTTPException(
            status_code=401,
            detail="Token Missing"
        )

    if authorization != "dish_express_token":
        raise HTTPException(
            status_code=401,
            detail="Invalid Token"
        )

    return authorization