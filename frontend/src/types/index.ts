export interface Artist {
  id: number;
  name: string;
  image_url: string;
}

export interface Album {
  id: number;
  title: string;
  cover_url: string;
  artist: Artist;
}

export interface Song {
  id: number;
  title: string;
  duration: number;
  audio_url: string;
  album: Album;
  artist: Artist;
}
