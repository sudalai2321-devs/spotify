from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.database import get_db
from app.models.models import Song, User
from app.schemas.music import SongOut
from app.api.deps import get_current_user
from typing import List

router = APIRouter()

@router.get("/", response_model=List[SongOut])
def get_songs(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    songs = db.query(Song).offset(skip).limit(limit).all()
    return songs

@router.get("/liked", response_model=List[SongOut])
def get_liked_songs(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return current_user.liked_songs_rel

@router.get("/{song_id}", response_model=SongOut)
def get_song(song_id: int, db: Session = Depends(get_db)):
    song = db.query(Song).filter(Song.id == song_id).first()
    if not song:
        raise HTTPException(status_code=404, detail="Song not found")
    return song

@router.post("/{song_id}/like")
def like_song(song_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    song = db.query(Song).filter(Song.id == song_id).first()
    if not song:
        raise HTTPException(status_code=404, detail="Song not found")
    
    if song not in current_user.liked_songs_rel:
        current_user.liked_songs_rel.append(song)
        db.commit()
    return {"message": "Song liked successfully"}

@router.delete("/{song_id}/like")
def unlike_song(song_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    song = db.query(Song).filter(Song.id == song_id).first()
    if not song:
        raise HTTPException(status_code=404, detail="Song not found")
    
    if song in current_user.liked_songs_rel:
        current_user.liked_songs_rel.remove(song)
        db.commit()
    return {"message": "Song unliked successfully"}
