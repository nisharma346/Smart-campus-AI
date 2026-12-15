
from pydantic import BaseModel, Field


class MatchingRequest(BaseModel):
    lost_status: str = Field(pattern="^lost$")
    found_status: str = Field(pattern="^found$")

    lost_title: str = Field(min_length=1, max_length=150)
    lost_description: str = Field(min_length=1)

    found_title: str = Field(min_length=1, max_length=150)
    found_description: str = Field(min_length=1)


class MatchingResponse(BaseModel):
    similarity_score: float
    result: str
