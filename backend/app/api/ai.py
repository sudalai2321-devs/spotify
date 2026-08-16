from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.database import get_db
from app.models.models import Song, Playlist, User
from app.api.deps import get_current_user
from pydantic import BaseModel
import random

router = APIRouter()

class PromptRequest(BaseModel):
    prompt: str

@router.get("/recommendations")
def get_recommendations(db: Session = Depends(get_db)):
    # Simple rule-based recommendation: randomly pick 10 songs
    songs = db.query(Song).all()
    recommended = random.sample(songs, min(len(songs), 10))
    return [
        {
            "id": s.id, "title": s.title, "audio_url": s.audio_url, 
            "duration": s.duration, "album": {"cover_url": s.album.cover_url}, 
            "artist": {"name": s.artist.name}
        } 
        for s in recommended
    ]

@router.post("/generate-playlist")
def generate_ai_playlist(request: PromptRequest, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    """
    Generates a playlist based on a natural language prompt.
    Without an external LLM, it uses a rule-based approach.
    """
    songs = db.query(Song).all()
    # Simple mock logic: just take 5 random songs for the "generated" playlist
    selected_songs = random.sample(songs, min(len(songs), 5))
    
    playlist = Playlist(
        name=f"AI Mix: {request.prompt[:15]}...",
        description=f"Generated playlist for: {request.prompt}",
        creator_id=current_user.id,
        cover_url="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop"
    )
    db.add(playlist)
    db.commit()
    db.refresh(playlist)
    
    for song in selected_songs:
        playlist.songs.append(song)
    db.commit()
    
    return {
        "id": playlist.id,
        "name": playlist.name,
        "message": "Playlist generated successfully."
    }

@router.get("/dj")
def ai_dj_session(db: Session = Depends(get_db)):
    """
    Simulates an AI DJ session that picks the next tracks and provides commentary.
    """
    songs = db.query(Song).all()
    next_track = random.choice(songs) if songs else None
    
    return {
        "dj_commentary": "Hey, this is your AI DJ. Up next, we have a track that perfectly matches your current mood.",
        "next_track": {
            "id": next_track.id, "title": next_track.title, "audio_url": next_track.audio_url,
            "album": {"cover_url": next_track.album.cover_url}, "artist": {"name": next_track.artist.name}
        } if next_track else None
    }
