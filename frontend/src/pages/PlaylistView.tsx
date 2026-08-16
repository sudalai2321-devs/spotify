import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import { Play, Heart, MoreHorizontal, Clock } from 'lucide-react';
import { usePlayerStore } from '../store/usePlayerStore';
import type { Song } from '../types';

const PlaylistView = () => {
  const { id } = useParams();
  const [playlist, setPlaylist] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { setCurrentSong, currentSong, isPlaying, setIsPlaying, setQueue, likedSongs, toggleLike } = usePlayerStore();

  useEffect(() => {
    const fetchPlaylist = async () => {
      try {
        if (id === 'liked') {
          const response = await api.get('/songs/liked');
          setPlaylist({
            id: 'liked',
            name: 'Liked Songs',
            description: 'Your favorite tracks',
            cover_url: 'https://images.unsplash.com/photo-1493225457124-a1a2a5956093?q=80&w=400&auto=format&fit=crop', // Blue/Purple gradient equivalent image
            songs: response.data,
            creator: { username: 'You' }
          });
        } else {
          const response = await api.get(`/playlists/${id}`);
          setPlaylist(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch playlist", error);
      }
    };
    if (id) fetchPlaylist();
  }, [id, likedSongs]);

  const handlePlayPlaylist = () => {
    if (playlist?.songs?.length > 0) {
      setQueue(playlist.songs);
      setCurrentSong(playlist.songs[0]);
    }
  };

  const handlePlaySong = (song: Song, index: number) => {
    if (playlist?.songs) {
      setQueue(playlist.songs.slice(index));
      setCurrentSong(song);
    }
  };

  if (!playlist) return <div className="p-8 text-white font-semibold">Loading...</div>;

  return (
    <div className="animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-end gap-6 p-6 md:p-8 bg-gradient-to-b from-indigo-800/40 to-slate-900 pt-24">
        <img src={playlist.cover_url} alt={playlist.name} className="w-48 h-48 md:w-56 md:h-56 shadow-[0_12px_24px_rgba(0,0,0,0.5)] object-cover rounded-md" />
        <div className="flex flex-col gap-2 w-full">
          <span className="text-sm font-semibold uppercase tracking-wider text-white">Playlist</span>
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-4">{playlist.name}</h1>
          <p className="text-gray-300 font-medium">{playlist.description}</p>
          <div className="flex items-center gap-2 text-sm font-semibold mt-2">
            <span className="text-white hover:underline cursor-pointer">{playlist.creator?.username || 'Spotify'}</span>
            <span className="text-gray-400">• {playlist.songs?.length || 0} songs</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="px-6 md:px-8 py-6 flex items-center gap-6">
        <button 
          onClick={handlePlayPlaylist}
          className="w-14 h-14 rounded-full bg-emerald-500 flex items-center justify-center hover:scale-105 hover:bg-emerald-400 transition-all shadow-lg"
        >
          <Play fill="black" className="text-black ml-1" size={28} />
        </button>
        <button 
          onClick={() => toggleLike(playlist.id)}
          className={`transition-colors ${likedSongs.has(playlist.id) ? 'text-emerald-500' : 'text-gray-400 hover:text-white'}`}
        >
          <Heart size={32} fill={likedSongs.has(playlist.id) ? "currentColor" : "none"} />
        </button>
        <button className="text-gray-400 hover:text-white transition-colors">
          <MoreHorizontal size={32} />
        </button>
      </div>

      {/* Song List */}
      <div className="px-6 md:px-8 pb-10">
        <div className="grid grid-cols-[16px_1fr_1fr_minmax(120px,1fr)] md:grid-cols-[16px_1fr_1fr_minmax(120px,1fr)] gap-4 px-4 py-2 text-gray-400 text-sm font-semibold border-b border-gray-800 uppercase tracking-wider sticky top-16 bg-slate-900/90 backdrop-blur-md z-10">
          <div className="text-right">#</div>
          <div>Title</div>
          <div className="hidden md:block">Album</div>
          <div className="flex justify-end pr-8"><Clock size={16} /></div>
        </div>

        <div className="mt-4 flex flex-col gap-1">
          {playlist.songs?.map((song: Song, idx: number) => (
            <div 
              key={song.id} 
              onClick={() => handlePlaySong(song, idx)}
              className="grid grid-cols-[16px_1fr_1fr_minmax(120px,1fr)] gap-4 px-4 py-2 items-center hover:bg-white/10 rounded-md group cursor-pointer transition-colors"
            >
              <div className="text-right text-gray-400 group-hover:hidden">{idx + 1}</div>
              <div className="hidden group-hover:flex text-white items-center justify-end"><Play fill="white" size={14} /></div>
              
              <div className="flex items-center gap-3 overflow-hidden">
                <img src={song.album?.cover_url} alt={song.title} className="w-10 h-10 object-cover rounded" />
                <div className="truncate">
                  <div className="font-semibold text-white truncate">{song.title}</div>
                  <div className="text-sm text-gray-400 truncate hover:underline hover:text-white">{song.artist?.name}</div>
                </div>
              </div>
              
              <div className="hidden md:block text-sm text-gray-400 hover:underline hover:text-white truncate">{song.album?.title}</div>
              
              <div className="flex items-center justify-end gap-4 pr-4">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLike(song.id);
                  }}
                  className={`transition-colors opacity-0 group-hover:opacity-100 ${likedSongs.has(song.id) ? 'text-emerald-500 opacity-100' : 'text-gray-400 hover:text-white'}`}
                >
                  <Heart size={20} fill={likedSongs.has(song.id) ? "currentColor" : "none"} />
                </button>
                <div className="text-sm text-gray-400 w-12 text-right">
                  {Math.floor(song.duration / 60)}:{(song.duration % 60).toString().padStart(2, '0')}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlaylistView;
