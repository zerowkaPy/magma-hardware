from typing import Annotated

from fastapi import APIRouter, Request, Depends, HTTPException, status, Response
from fastapi.responses import RedirectResponse, JSONResponse

from src.repository.user_repository import UserRepository
from src.repository.token_repository import TokenRepository

from ..utils.oauth import oauth
from ..utils.jwt_token import JWTToken
from ..utils import password_hasher
from ..dependencies.get_db import Session
from ..dependencies.refresh_token import refresh_token
from ..dependencies.get_current_user import CurrentUser
from ..models.credential_model import CredentialRegisterModel, CredentialLoginModel
from ..models.user_model import UserModel
from .. import error
from src.config import settings

auth_router = APIRouter()

@auth_router.get("/auth/google/login")
async def auth_google_login(request: Request):

    redirect_uri = request.url_for("auth_google_callback")

    return await oauth.google.authorize_redirect(
        request,
        redirect_uri,
    )

@auth_router.get("/auth/google/callback")
async def auth_google_callback(request: Request, session: Session):

    token = await oauth.google.authorize_access_token(request)

    userinfo = token["userinfo"]
    user = await UserRepository.get_or_create_google_user(
        session=session,
        userinfo=userinfo)

    access_token, refresh_token = JWTToken.create_token_pair(user.id)
    hashed_refresh = JWTToken.hash_refresh_token(refresh_token)
    await TokenRepository.mark_all_as_expired(
        session=session,
        user_id=user.id
    )
    await TokenRepository.add_refresh(
        session=session,
        user_id=user.id,
        hashed_token=hashed_refresh)

    response = RedirectResponse(url=settings.FRONTEND_REDIRECT_URL)
    response.set_cookie(
            key="access_token",
            value=access_token,
            httponly=True,
            secure=False, # True on production
            samesite="lax",
            path="/",
        )
    
    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=False, # True on production
        samesite="lax",
        path="/auth/refresh/",
    )

    return response

@auth_router.post("/auth/register")
async def auth_register(session: Session, credential: CredentialRegisterModel):
    email = credential.email
    password = credential.password
    first_name = credential.first_name
    last_name = credential.last_name

    if await UserRepository.get_our_user(
            session=session,
            email=email) is not None:
        raise error.email_is_already_taken
    hashed_pasword = password_hasher.hash_password(password)
    user = await UserRepository.add_from_us(
        session=session,
        email=email,
        hashed_password=hashed_pasword,
        first_name=first_name,
        last_name=last_name
    )
    access_token, refresh_token = JWTToken.create_token_pair(user.id)
    hashed_refresh = JWTToken.hash_refresh_token(refresh_token)
    await TokenRepository.mark_all_as_expired(
            session=session,
            user_id=user.id
        )
    await TokenRepository.add_refresh(
        session=session,
        user_id=user.id,
        hashed_token=hashed_refresh)

    response = JSONResponse(content={
        "id": user.id,
        "email": user.email,
        "first_name": user.first_name,
        "last_name": user.last_name
    })
    response.set_cookie(
        key="access_token",
        value=access_token,
        httponly=True,
        secure=False, # True on production
        samesite="lax",
        path="/",
    )

    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=False, # True on production
        samesite="lax",
        path="/auth/refresh/",
    )

    return response

@auth_router.post("/auth/login")
async def auth_login(session: Session, credential: CredentialLoginModel):
    email = credential.email
    password = credential.password

    if (user:= await UserRepository.get_our_user(
            session=session,
            email=email)) is None:
        raise error.auth_error
    elif user.hashed_password is None:
        raise error.google_user_only
    
    if not password_hasher.verify_password(password, user.hashed_password):
        raise error.auth_error

    access_token, refresh_token = JWTToken.create_token_pair(user.id)
    hashed_refresh = JWTToken.hash_refresh_token(refresh_token)
    await TokenRepository.mark_all_as_expired(
            session=session,
            user_id=user.id
        )
    await TokenRepository.add_refresh(
        session=session,
        user_id=user.id,
        hashed_token=hashed_refresh)

    response = JSONResponse(content={
            "id": user.id,
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name
        })
    response.set_cookie(
        key="access_token",
        value=access_token,
        httponly=True,
        secure=False, # True on production
        samesite="lax",
        path="/",
    )

    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=False, # True on production
        samesite="lax",
        path="/auth/refresh/",
    )

    return response

@auth_router.post("/auth/refresh")
async def refresh_access_token(refresh_token: Annotated[str, Depends(refresh_token)]):
    payload = JWTToken.decode_token(refresh_token)
    user_id = int(payload["sub"])

    new_access_token = JWTToken.create_access_token(user_id)

    response = Response()
    response.set_cookie(
        key="access_token",
        value=new_access_token,
        httponly=True,
        secure=False, # True on production
        samesite="lax",
        path="/",
    )
    return response

@auth_router.get("/auth/me")
async def validate_user(user: CurrentUser):
    return UserModel.model_validate(user)

@auth_router.post("/auth/logout", status_code=status.HTTP_200_OK)
def auth_logout(response: Response):
    response.delete_cookie(
        key="access_token",
        httponly=True,
        samesite="lax",
        secure=False    # True on production
    )
    response.delete_cookie(
        key="refresh_token",
        httponly=True,
        samesite="lax",
        secure=True
    )
    
    return {"detail": "Successfully logged out"}


