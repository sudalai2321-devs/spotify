from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, DateTime, Float, Text, JSON, Table
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database.database import Base

# Association Tables
playlist_songs = Table(
    'playlist_songs',
    Base.metadata,
    Column('playlist_id', Integer, ForeignKey('playlists.id', ondelete='CASCADE'), primary_key=True),
    Column('song_id', Integer, ForeignKey('songs.id', ondelete='CASCADE'), primary_key=True),
    Column('added_at', DateTime(timezone=True), server_default=func.now()),
    Column('order', Integer, default=0)
)

liked_songs = Table(
    'liked_songs',
    Base.metadata,
    Column('user_id', Integer, ForeignKey('users.id', ondelete='CASCADE'), primary_key=True),
    Column('song_id', Integer, ForeignKey('songs.id', ondelete='CASCADE'), primary_key=True),
    Column('liked_at', DateTime(timezone=True), server_default=func.now())
)

followed_artists = Table(
    'followed_artists',
    Base.metadata,
    Column('user_id', Integer, ForeignKey('users.id', ondelete='CASCADE'), primary_key=True),
    Column('artist_id', Integer, ForeignKey('artists.id', ondelete='CASCADE'), primary_key=True),
    Column('followed_at', DateTime(timezone=True), server_default=func.now())
)

class User(Base):
    __tablename__ = 'users'

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    role = Column(String, default='USER') # USER, ARTIST, ADMIN
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    profile = relationship("Profile", back_populates="user", uselist=False)
    playlists = relationship("Playlist", back_populates="creator")
    liked_songs_rel = relationship("Song", secondary=liked_songs, back_populates="liked_by")
    listening_history = relationship("ListeningHistory", back_populates="user")
    queue = relationship("Queue", back_populates="user", uselist=False)

class Profile(Base):
    __tablename__ = 'profiles'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id', ondelete='CASCADE'), unique=True)
    display_name = Column(String)
    bio = Column(String)
    avatar_url = Column(String)
    theme_preference = Column(String, default='dark')

    user = relationship("User", back_populates="profile")

class Artist(Base):
    __tablename__ = 'artists'

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
    bio = Column(Text)
    image_url = Column(String)
    verified = Column(Boolean, default=False)
    user_id = Column(Integer, ForeignKey('users.id', ondelete='SET NULL'), nullable=True) # If artist claims profile

    albums = relationship("Album", back_populates="artist")
    songs = relationship("Song", back_populates="artist")

class Album(Base):
    __tablename__ = 'albums'

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True, nullable=False)
    artist_id = Column(Integer, ForeignKey('artists.id', ondelete='CASCADE'))
    release_date = Column(DateTime(timezone=True))
    cover_url = Column(String)
    genre = Column(String)

    artist = relationship("Artist", back_populates="albums")
    songs = relationship("Song", back_populates="album")

class Song(Base):
    __tablename__ = 'songs'

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True, nullable=False)
    album_id = Column(Integer, ForeignKey('albums.id', ondelete='CASCADE'))
    artist_id = Column(Integer, ForeignKey('artists.id', ondelete='CASCADE'))
    duration = Column(Integer) # in seconds
    audio_url = Column(String, nullable=False)
    track_number = Column(Integer)
    plays = Column(Integer, default=0)

    album = relationship("Album", back_populates="songs")
    artist = relationship("Artist", back_populates="songs")
    liked_by = relationship("User", secondary=liked_songs, back_populates="liked_songs_rel")
    lyrics = relationship("Lyric", back_populates="song", uselist=False)

class Playlist(Base):
    __tablename__ = 'playlists'

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
    description = Column(String)
    cover_url = Column(String)
    creator_id = Column(Integer, ForeignKey('users.id', ondelete='CASCADE'))
    is_public = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    creator = relationship("User", back_populates="playlists")
    songs = relationship("Song", secondary=playlist_songs)

class ListeningHistory(Base):
    __tablename__ = 'listening_history'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id', ondelete='CASCADE'))
    song_id = Column(Integer, ForeignKey('songs.id', ondelete='CASCADE'))
    listened_at = Column(DateTime(timezone=True), server_default=func.now())
    duration_listened = Column(Integer) # in seconds

    user = relationship("User", back_populates="listening_history")
    song = relationship("Song")

class Queue(Base):
    __tablename__ = 'queues'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id', ondelete='CASCADE'), unique=True)
    song_ids = Column(JSON) # List of song IDs
    current_index = Column(Integer, default=0)

    user = relationship("User", back_populates="queue")

class Lyric(Base):
    __tablename__ = 'lyrics'

    id = Column(Integer, primary_key=True, index=True)
    song_id = Column(Integer, ForeignKey('songs.id', ondelete='CASCADE'), unique=True)
    text = Column(Text)
    synced_data = Column(JSON) # Array of {time: float, text: string}

    song = relationship("Song", back_populates="lyrics")
