from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field, ConfigDict


class ItemCreate(BaseModel):
    title: str = Field(min_length=2, max_length=150)
    description: str = Field(min_length=5)
    category: str = Field(min_length=2, max_length=100)
    status: Literal["lost", "found"]
    location: str = Field(min_length=2, max_length=255)
    image_url: str | None = None


class ItemResponse(BaseModel):
    id: int
    title: str
    description: str
    category: str
    status: str
    location: str
    image_url: str | None
    reported_by: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

class ItemUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=2, max_length=150)
    description: str | None = Field(default=None, min_length=5)
    category: str | None = Field(default=None, min_length=2, max_length=100)
    status: Literal["lost", "found"] | None = None
    location: str | None = Field(default=None, min_length=2, max_length=255)
    image_url: str | None = None
