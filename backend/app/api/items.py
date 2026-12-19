
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.dependencies import get_db, get_current_user
from app.models.item import Item
from app.models.user import User
from app.schemas.item import ItemCreate, ItemResponse, ItemUpdate
from app.services.ai_matching import get_ai_match_score

router = APIRouter(prefix="/items", tags=["Lost & Found Items"])


@router.post("/", response_model=ItemResponse, status_code=status.HTTP_201_CREATED)
def create_item(
    item_data: ItemCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    new_item = Item(
        title=item_data.title,
        description=item_data.description,
        category=item_data.category,
        status=item_data.status,
        location=item_data.location,
        image_url=item_data.image_url,
        reported_by=current_user.id,
    )

    db.add(new_item)
    db.commit()
    db.refresh(new_item)

    return new_item
@router.get("/", response_model=list[ItemResponse])
def get_all_items(
    status_filter: str | None = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    query = db.query(Item)

    if status_filter:
        if status_filter not in ["lost", "found"]:
            raise HTTPException(
                status_code=400,
                detail="Status must be lost or found",
            )

        query = query.filter(Item.status == status_filter)

    return query.order_by(Item.created_at.desc()).all()

@router.get("/{item_id}", response_model=ItemResponse)
def get_item_by_id(
    item_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    item = db.query(Item).filter(Item.id == item_id).first()

    if item is None:
        raise HTTPException(
            status_code=404,
            detail="Item not found",
        )

    return item

@router.patch("/{item_id}", response_model=ItemResponse)
def update_item(
    item_id: int,
    item_data: ItemUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    item = db.query(Item).filter(Item.id == item_id).first()

    if item is None:
        raise HTTPException(
            status_code=404,
            detail="Item not found",
        )

    if item.reported_by != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="You can only update your own items",
        )

    updates = item_data.model_dump(exclude_unset=True)

    for field, value in updates.items():
        setattr(item, field, value)

    if not updates:
        raise HTTPException(
            status_code=400,
            detail="Please provide at least one field to update",
        )

    db.commit()
    db.refresh(item)

    return item
@router.delete("/{item_id}")
def delete_item(
    item_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    item = db.query(Item).filter(Item.id == item_id).first()

    if item is None:
        raise HTTPException(
            status_code=404,
            detail="Item not found",
        )

    if item.reported_by != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="You can only delete your own items",
        )

    db.delete(item)
    db.commit()

    return {"message": "Item deleted successfully"}




@router.get("/{item_id}/matches")
def find_item_matches(
    item_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    item = db.query(Item).filter(Item.id == item_id).first()

    if item is None:
        raise HTTPException(
            status_code=404,
            detail="Item not found",
        )

    if item.status == "lost":
        opposite_status = "found"
    elif item.status == "found":
        opposite_status = "lost"
    else:
        raise HTTPException(
            status_code=400,
            detail="Invalid item status",
        )

    candidates = (
        db.query(Item)
        .filter(Item.status == opposite_status)
        .order_by(Item.created_at.desc())
        .limit(50)
        .all()
    )

    matches = []

    for candidate in candidates:
        try:
            if item.status == "lost":
                result = get_ai_match_score(item, candidate)
            else:
                result = get_ai_match_score(candidate, item)

            matches.append({
                "item_id": candidate.id,
                "title": candidate.title,
                "category": candidate.category,
                "location": candidate.location,
                "status": candidate.status,
                "similarity_score": result["similarity_score"],
                "result": result["result"],
            })

        except RuntimeError as error:
            raise HTTPException(
                status_code=503,
                detail=str(error),
            )

    matches.sort(
        key=lambda match: match["similarity_score"],
        reverse=True,
    )

    return {
        "searched_item_id": item.id,
        "searched_item_status": item.status,
        "total_candidates_checked": len(matches),
        "matches": matches,
    }

