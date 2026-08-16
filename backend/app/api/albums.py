from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.database import get_db
from app.models.models import Album
from app.schemas.music import AlbumOut
from typing import List

router = APIRouter()

@router.get("/", response_model=List[AlbumOut])
def get_albums(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    albums = db.query(Album).offset(skip).limit(limit).all()
    return albums

@router.get("/{album_id}", response_model=AlbumOut)
def get_album(album_id: int, db: Session = Depends(get_db)):
    album = db.query(Album).filter(Album.id == album_id).first()
    if not album:
        raise HTTPException(status_code=404, detail="Album not found")
    return album
