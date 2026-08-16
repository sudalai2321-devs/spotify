from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from app.schemas.user import UserOut

class ArtistBase(BaseModel):
    name: str
    bio: Optional[str] = None
    image_url: Optional[str] = None
    verified: bool = False

class ArtistOut(ArtistBase):
    id: int
    class Config:
        from_attributes = True

class AlbumBase(BaseModel):
    title: str
    release_date: Optional[datetime] = None
    cover_url: Optional[str] = None
    genre: Optional[str] = None

class AlbumOut(AlbumBase):
    id: int
    artist_id: int
    artist: ArtistOut
    class Config:
        from_attributes = True

class SongBase(BaseModel):
    title: str
    duration: int
    audio_url: str
    track_number: Optional[int] = None
    plays: int = 0

class SongOut(SongBase):
    id: int
    album_id: int
    artist_id: int
    artist: ArtistOut
    album: AlbumOut
    class Config:
        from_attributes = True

class PlaylistBase(BaseModel):
    name: str
    description: Optional[str] = None
    cover_url: Optional[str] = None
    is_public: bool = True

class PlaylistCreate(PlaylistBase):
    pass

class PlaylistOut(PlaylistBase):
    id: int
    creator_id: int
    created_at: datetime
    creator: UserOut
    songs: List[SongOut] = []
    class Config:
        from_attributes = True
