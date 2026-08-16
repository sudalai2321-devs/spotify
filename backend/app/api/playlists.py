from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.database import get_db
from app.models.models import Playlist, Song, User
from app.schemas.music import PlaylistOut, PlaylistCreate
from app.api.deps import get_current_user
from typing import List

router = APIRouter()

@router.get("/", response_model=List[PlaylistOut])
def get_playlists(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    playlists = db.query(Playlist).filter(Playlist.is_public == True).offset(skip).limit(limit).all()
    return playlists

@router.post("/", response_model=PlaylistOut)
def create_playlist(playlist: PlaylistCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    db_playlist = Playlist(**playlist.model_dump(), creator_id=current_user.id)
    db.add(db_playlist)
    db.commit()
    db.refresh(db_playlist)
    return db_playlist

@router.get("/{playlist_id}", response_model=PlaylistOut)
def get_playlist(playlist_id: int, db: Session = Depends(get_db)):
    playlist = db.query(Playlist).filter(Playlist.id == playlist_id).first()
    if not playlist:
        raise HTTPException(status_code=404, detail="Playlist not found")
    return playlist

@router.post("/{playlist_id}/songs")
def add_song_to_playlist(playlist_id: int, song_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    playlist = db.query(Playlist).filter(Playlist.id == playlist_id).first()
    if not playlist:
        raise HTTPException(status_code=404, detail="Playlist not found")
    
    if playlist.creator_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to edit this playlist")
        
    song = db.query(Song).filter(Song.id == song_id).first()
    if not song:
        raise HTTPException(status_code=404, detail="Song not found")
        
    if song not in playlist.songs:
        playlist.songs.append(song)
        db.commit()
    
    return {"message": "Song added to playlist"}

@router.delete("/{playlist_id}/songs/{song_id}")
def remove_song_from_playlist(playlist_id: int, song_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    playlist = db.query(Playlist).filter(Playlist.id == playlist_id).first()
    if not playlist:
        raise HTTPException(status_code=404, detail="Playlist not found")
    
    if playlist.creator_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to edit this playlist")
        
    song = db.query(Song).filter(Song.id == song_id).first()
    if song in playlist.songs:
        playlist.songs.remove(song)
        db.commit()
        
    return {"message": "Song removed from playlist"}
