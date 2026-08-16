from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import auth, songs, playlists, artists, albums, search, ai

app = FastAPI(title="AURA MUSIC API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(songs.router, prefix="/api/songs", tags=["songs"])
app.include_router(playlists.router, prefix="/api/playlists", tags=["playlists"])
app.include_router(artists.router, prefix="/api/artists", tags=["artists"])
app.include_router(albums.router, prefix="/api/albums", tags=["albums"])
app.include_router(search.router, prefix="/api/search", tags=["search"])
app.include_router(ai.router, prefix="/api/ai", tags=["ai"])

@app.get("/")
def read_root():
    return {"message": "Welcome to AURA MUSIC API"}
