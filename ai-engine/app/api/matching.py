
from fastapi import APIRouter, HTTPException

from app.schemas.matching import MatchingRequest, MatchingResponse
from app.services.text_embedding import text_embedding_service
from app.services.similarity import calculate_similarity

router = APIRouter(prefix="/matching", tags=["AI Matching"])


@router.post("/", response_model=MatchingResponse)
def match_items(data: MatchingRequest):

    try:
        lost_text = (
            data.lost_title + " " + data.lost_description
        )

        found_text = (
            data.found_title + " " + data.found_description
        )

        lost_embedding = text_embedding_service.generate_embedding(
            lost_text
        )

        found_embedding = text_embedding_service.generate_embedding(
            found_text
        )

        score = calculate_similarity(
            lost_embedding,
            found_embedding
        )

        return MatchingResponse(
            similarity_score=score,
            result="Candidate match for further verification"
        )

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )
