import os
import sys
from datetime import datetime, timedelta

sys.path.insert(0, os.path.realpath(os.path.join(os.path.dirname(__file__), '..', '..')))

from app.database.database import SessionLocal, Base, engine
from app.models.models import User, Profile, Artist, Album, Song, Playlist, followed_artists, playlist_songs
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def get_password_hash(password):
    return pwd_context.hash(password)

def seed_db():
    db = SessionLocal()
    try:
        print("Resetting database...")
        # Drop all tables and recreate them to ensure a clean slate
        Base.metadata.drop_all(bind=engine)
        Base.metadata.create_all(bind=engine)

        print("Seeding database...")

        demo_user = User(
            username="demouser",
            email="demo@auramusic.com",
            password_hash=get_password_hash("password123"),
            role="USER"
        )
        db.add(demo_user)
        db.commit()

        demo_profile = Profile(
            user_id=demo_user.id,
            display_name="Demo User",
            bio="Music enthusiast.",
            avatar_url="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
        )
        db.add(demo_profile)

        admin_user = User(
            username="admin",
            email="admin@auramusic.com",
            password_hash=get_password_hash("admin123"),
            role="ADMIN"
        )
        db.add(admin_user)
        db.commit()

        artist_data = [
            {"name": "Anirudh Ravichander", "bio": "Indian music composer and singer who primarily works in Tamil cinema.", "image": "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=400&auto=format&fit=crop"},
            {"name": "A.R. Rahman", "bio": "Oscar-winning composer and singer.", "image": "https://images.unsplash.com/photo-1516280440502-861f5b61e276?q=80&w=400&auto=format&fit=crop"},
            {"name": "Yuvan Shankar Raja", "bio": "Indian film score and soundtrack composer.", "image": "https://images.unsplash.com/photo-1598387181032-a310322db565?q=80&w=400&auto=format&fit=crop"},
            {"name": "Harris Jayaraj", "bio": "Composer from Chennai.", "image": "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=400&auto=format&fit=crop"},
            {"name": "Sid Sriram", "bio": "Indian-American music producer and playback singer.", "image": "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=400&auto=format&fit=crop"}
        ]
        
        artists = []
        for a in artist_data:
            artist = Artist(name=a["name"], bio=a["bio"], image_url=a["image"], verified=True)
            db.add(artist)
            artists.append(artist)
        db.commit()

        albums_data = [
            {"title": "Leo", "artist_index": 0, "cover": "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=400&auto=format&fit=crop"},
            {"title": "Jailer", "artist_index": 0, "cover": "https://images.unsplash.com/photo-1525926477800-7a3b10316ac6?q=80&w=400&auto=format&fit=crop"},
            {"title": "Ponniyin Selvan", "artist_index": 1, "cover": "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=400&auto=format&fit=crop"},
            {"title": "Paiyaa", "artist_index": 2, "cover": "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=400&auto=format&fit=crop"},
            {"title": "Vaaranam Aayiram", "artist_index": 3, "cover": "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?q=80&w=400&auto=format&fit=crop"}
        ]

        albums = []
        for a in albums_data:
            album = Album(title=a["title"], artist_id=artists[a["artist_index"]].id, release_date=datetime.now(), cover_url=a["cover"], genre="Tamil")
            db.add(album)
            albums.append(album)
        db.commit()

        songs_metadata = [
            ("Badass", 0, 0), ("Naa Ready", 0, 0), ("Hukum", 1, 0),
            ("Kaavaalaa", 1, 0), ("Ponni Nadhi", 2, 1), ("Rowdy Baby", 3, 2),
            ("Aalaporan Thamizhan", 2, 1), ("Kutty Story", 0, 0), ("Verithanam", 2, 1),
            ("Why This Kolaveri Di", 0, 0), ("Thuli Thuli", 3, 2), ("Adiye", 3, 4),
            ("Enamo Aedho", 4, 3), ("Nenjukkul Peidhidum", 4, 3), ("Ava Enna", 4, 3)
        ]
        
        itunes_urls = [
            "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6c/a2/17/6ca2178b-46ab-9d33-f84c-4c59bf53c73d/mzaf_16544885937595911593.plus.aac.p.m4a",
            "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/60/45/bc/6045bcf3-badc-db56-d044-adf6b14b0816/mzaf_7981634368973271980.plus.aac.p.m4a",
            "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/20/4b/a5/204ba5f1-aa95-9204-049a-3af28613dfdb/mzaf_9848955577816183835.plus.aac.p.m4a",
            "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a5/17/86/a517861e-ea79-edaa-0b43-82c9e75c0beb/mzaf_16913299593822611847.plus.aac.p.m4a",
            "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d2/d3/70/d2d3702d-eee6-4248-b9f8-4a59ea1b48d7/mzaf_11570208148313749811.plus.aac.p.m4a",
            "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/91/17/90/911790e5-27e3-6021-da30-bddf59576e3d/mzaf_3831305118076812899.plus.aac.p.m4a",
            "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6c/a2/17/6ca2178b-46ab-9d33-f84c-4c59bf53c73d/mzaf_16544885937595911593.plus.aac.p.m4a",
            "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ae/12/48/ae12482e-d62a-9013-bdbc-0f0f8f638357/mzaf_5940478263765495268.plus.aac.p.m4a",
            "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f2/8d/0f/f28d0fa0-44e4-4c95-79e2-e3929569b8df/mzaf_3704945305239446483.plus.aac.p.m4a",
            "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9c/b6/47/9cb647c8-7a88-e45a-3d96-26d60432fd9e/mzaf_18327520659217913330.plus.aac.p.m4a",
            "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/37/6f/7e/376f7e47-cf36-f637-1e53-a3c988f05a4b/mzaf_10634122493686514487.plus.aac.p.m4a",
            "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/11/b6/81/11b68177-8734-9d43-395d-c7234aee9e4d/mzaf_8742151847245959498.plus.aac.p.m4a",
            "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/60/45/bc/6045bcf3-badc-db56-d044-adf6b14b0816/mzaf_7981634368973271980.plus.aac.p.m4a",
            "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0b/49/ae/0b49aecd-5257-1055-0317-99d86f9cefa8/mzaf_3285911832066680267.plus.aac.p.m4a",
            "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/df/d6/62/dfd6622e-0409-f57a-a81e-88dda6fe2b9f/mzaf_17196035647407714069.plus.aac.p.m4a"
        ]

        songs = []
        for i in range(15):
            title, album_idx, artist_idx = songs_metadata[i]
            song = Song(
                title=title,
                album_id=albums[album_idx].id,
                artist_id=artists[artist_idx].id,
                duration=30, # Previews are typically 30 seconds
                audio_url=itunes_urls[i],
                track_number=i+1,
                plays=1000 * (i+1)
            )
            db.add(song)
            songs.append(song)
        db.commit()

        playlist1 = Playlist(
            name="Chill Vibes",
            description="Perfect for relaxing.",
            cover_url="https://images.unsplash.com/photo-1499540633125-484965b60031?q=80&w=400&auto=format&fit=crop",
            creator_id=demo_user.id,
            is_public=True
        )
        playlist2 = Playlist(
            name="Workout Mix",
            description="Get pumped.",
            cover_url="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=400&auto=format&fit=crop",
            creator_id=demo_user.id,
            is_public=True
        )
        db.add_all([playlist1, playlist2])
        db.commit()
        
        for i in range(5):
            playlist1.songs.append(songs[i])
            playlist2.songs.append(songs[i+5])
        db.commit()

        print("Database seeding completed.")
    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_db()
