
from pydantic import BaseModel, EmailStr, Field, ConfigDict


class UserRegister(BaseModel):
    full_name: str = Field(min_length=2, max_length=100)
    university_email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    role: str = "student"


class UserLogin(BaseModel):
    university_email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    full_name: str
    university_email: EmailStr
    role: str
    is_active: bool

    model_config = ConfigDict(from_attributes=True)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"

class UserUpdate(BaseModel):
    full_name: str | None = Field(
        default=None,
        min_length=2,
        max_length=100
    )
