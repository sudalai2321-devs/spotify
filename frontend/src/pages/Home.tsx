import { Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import api from '../services/api';
import { usePlayerStore } from '../store/usePlayerStore';
import type { Song } from '../types';

const Home = () => {
  const [songs, setSongs] = useState<Song[]>([]);
  const { setCurrentSong, setQueue, currentSong, isPlaying, setIsPlaying } = usePlayerStore();

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const response = await api.get('/songs');
        setSongs(response.data);
        setQueue(response.data);
      } catch (error) {
        console.error("Failed to fetch songs", error);
      }
    };
    fetchSongs();
  }, [setQueue]);

  const handlePlaySong = (song: Song) => {
    if (currentSong?.id === song.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentSong(song);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="p-6 md:p-8">
      <h1 className="text-3xl font-bold mb-6 text-white tracking-tight">{getGreeting()}</h1>
      
      {/* 6 Grid Top Items */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
        {songs.slice(0, 6).map((song) => (
          <div 
            key={song.id} 
            onClick={() => handlePlaySong(song)}
            className="bg-white/5 hover:bg-white/10 transition-colors rounded overflow-hidden flex items-center gap-4 group cursor-pointer relative"
          >
            <img src={song.album?.cover_url || "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=400&auto=format&fit=crop"} alt={song.title} className="w-20 h-20 object-cover shadow-[0_8px_24px_rgba(0,0,0,0.5)] shrink-0" />
            <span className="font-bold text-sm truncate pr-4">{song.title}</span>
            <button className="absolute right-4 w-12 h-12 bg-emerald-500 rounded-full items-center justify-center shadow-lg hover:scale-105 hover:bg-emerald-400 transition-all opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hidden md:flex">
              <Play fill="black" className="text-black ml-1" size={24} />
            </button>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold mb-6 mt-8 hover:underline cursor-pointer tracking-tight">Trending Now</h2>
      <div className="flex gap-6 overflow-x-auto pb-6 custom-scrollbar">
        {songs.map((song) => (
          <div 
            key={song.id} 
            onClick={() => handlePlaySong(song)}
            className="bg-[#181818] p-4 rounded-md hover:bg-[#282828] transition-colors cursor-pointer group min-w-[180px] w-[180px] relative"
          >
            <div className="w-full aspect-square bg-gray-800 rounded-md mb-4 shadow-[0_8px_24px_rgba(0,0,0,0.5)] relative overflow-hidden">
              <img src={song.album?.cover_url || "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=400&auto=format&fit=crop"} alt={song.title} className="w-full h-full object-cover" />
              <button className="absolute bottom-2 right-2 w-12 h-12 bg-emerald-500 rounded-full items-center justify-center shadow-lg hover:scale-105 hover:bg-emerald-400 transition-all opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hidden md:flex z-10">
                <Play fill="black" className="text-black ml-1" size={24} />
              </button>
            </div>
            <h3 className="font-bold truncate mb-1">{song.title}</h3>
            <p className="text-sm text-gray-400 line-clamp-2 leading-snug font-medium">{song.artist?.name || 'Unknown Artist'}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
