import math

import httpx


AI_ENGINE_URL = "http://127.0.0.1:8001/api/v1/matching/"


def get_ai_match_score(lost_item, found_item):

    if lost_item.status != "lost" or found_item.status != "found":
        raise ValueError("Matching requires one lost item and one found item")

    payload = {
        "lost_status": "lost",
        "found_status": "found",
        "lost_title": lost_item.title,
        "lost_description": lost_item.description,
        "found_title": found_item.title,
        "found_description": found_item.description,
    }

    try:
        response = httpx.post(
            AI_ENGINE_URL,
            json=payload,
            timeout=60.0,
        )
        response.raise_for_status()
        try:
            result = response.json()
        except ValueError as error:
            raise RuntimeError("AI Engine returned an invalid response") from error

        if not isinstance(result, dict):
            raise RuntimeError("AI Engine returned an invalid response")

        similarity_score = result.get("similarity_score")
        match_result = result.get("result")
        if (
            isinstance(similarity_score, bool)
            or not isinstance(similarity_score, (int, float))
            or not isinstance(match_result, str)
        ):
            raise RuntimeError("AI Engine returned an invalid response")

        try:
            similarity_score = float(similarity_score)
        except OverflowError as error:
            raise RuntimeError("AI Engine returned an invalid response") from error

        if not math.isfinite(similarity_score):
            raise RuntimeError("AI Engine returned an invalid response")

        return {
            "similarity_score": similarity_score,
            "result": match_result,
        }

    except httpx.TimeoutException as error:
        raise RuntimeError("AI Engine request timed out") from error

    except httpx.RequestError as error:
        raise RuntimeError("Could not connect to AI Engine") from error

    except httpx.HTTPStatusError as error:
        raise RuntimeError("AI Engine returned an error") from error
