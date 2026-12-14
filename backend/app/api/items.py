
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.dependencies import get_db, get_current_user
from app.models.item import Item
from app.models.user import User
from app.schemas.item import ItemCreate, ItemResponse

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
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    items = (
        db.query(Item)
        .order_by(Item.created_at.desc())
        .all()
    )

    return items