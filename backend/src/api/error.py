from fastapi import HTTPException, status

unauthorized_error = HTTPException(status_code=status.HTTP_401_UNAUTHORIZED)

auth_error = HTTPException(
    status_code=status.HTTP_403_FORBIDDEN,
    detail="Authentication error."
)

email_is_already_taken = HTTPException(
    status_code=status.HTTP_409_CONFLICT,
    detail="Email is already registered.",
)

google_user_only = HTTPException(
    status_code=status.HTTP_403_FORBIDDEN,
    detail="This account uses Google Sign-In. Please sign in with Google.",
)

refresh_token_expired = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Refresh token expired",
    )

access_token_expired = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Access token expired",
    )