from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.database import get_db
from app.models.models import Song, Album, Artist, Playlist
from typing import Dict, Any

router = APIRouter()

@router.get("/")
def search_all(q: str, db: Session = Depends(get_db)) -> Dict[str, Any]:
    search_term = f"%{q}%"
    
    songs = db.query(Song).filter(Song.title.ilike(search_term)).limit(10).all()
    artists = db.query(Artist).filter(Artist.name.ilike(search_term)).limit(5).all()
    albums = db.query(Album).filter(Album.title.ilike(search_term)).limit(5).all()
    playlists = db.query(Playlist).filter(Playlist.name.ilike(search_term)).filter(Playlist.is_public == True).limit(5).all()
    
    return {
        "songs": [{"id": s.id, "title": s.title, "audio_url": s.audio_url, "duration": s.duration, "album": {"cover_url": s.album.cover_url}, "artist": {"name": s.artist.name}} for s in songs],
        "artists": [{"id": a.id, "name": a.name, "image_url": a.image_url} for a in artists],
        "albums": [{"id": a.id, "title": a.title, "cover_url": a.cover_url} for a in albums],
        "playlists": [{"id": p.id, "name": p.name, "cover_url": p.cover_url} for p in playlists]
    }
