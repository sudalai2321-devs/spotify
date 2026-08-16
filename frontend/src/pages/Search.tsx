import { useState, useEffect } from 'react';
import { Search as SearchIcon, Play, Heart } from 'lucide-react';
import api from '../services/api';
import { usePlayerStore } from '../store/usePlayerStore';
import type { Song, Artist, Album } from '../types';

interface SearchResults {
  songs: Song[];
  artists: Artist[];
  albums: Album[];
  playlists: any[];
}

const Search = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResults | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const { setCurrentSong, currentSong, isPlaying, setIsPlaying, setQueue, likedSongs, toggleLike } = usePlayerStore();

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (query.trim().length > 0) {
        performSearch(query);
      } else {
        setResults(null);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  const performSearch = async (searchQuery: string) => {
    setIsSearching(true);
    try {
      const response = await api.get(`/search?q=${searchQuery}`);
      setResults(response.data);
    } catch (error) {
      console.error("Search failed", error);
    } finally {
      setIsSearching(false);
    }
  };

  const handlePlaySong = (song: Song) => {
    if (currentSong?.id === song.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentSong(song);
      if (results?.songs) {
        setQueue(results.songs);
      }
    }
  };

  return (
    <div className="p-6 md:p-8">
      {/* Search Input */}
      <div className="relative max-w-md mb-8">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <SearchIcon className="text-gray-400" size={20} />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-3 border-none rounded-full bg-white text-black font-medium placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-lg"
          placeholder="What do you want to listen to?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {isSearching && <div className="text-emerald-500 font-semibold animate-pulse">Searching...</div>}

      {!isSearching && results && (
        <div className="space-y-8 animate-in fade-in duration-500">
          {/* Songs */}
          {results.songs.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Songs</h2>
              <div className="flex flex-col gap-2">
                {results.songs.map(song => (
                  <div 
                    key={song.id} 
                    className="flex items-center justify-between p-2 hover:bg-white/10 rounded-md group cursor-pointer transition-colors"
                    onClick={() => handlePlaySong(song)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img src={song.album?.cover_url || "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=400&auto=format&fit=crop"} alt={song.title} className="w-12 h-12 object-cover rounded shadow-md" />
                        <button className="absolute inset-0 bg-black/50 hidden group-hover:flex items-center justify-center rounded">
                          <Play fill="white" size={20} />
                        </button>
                      </div>
                      <div>
                        <div className="font-semibold text-white group-hover:text-emerald-500 transition-colors">{song.title}</div>
                        <div className="text-sm text-gray-400">{song.artist?.name}</div>
                      </div>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLike(song.id);
                      }}
                      className="text-gray-400 hover:text-white mr-4 transition-colors"
                    >
                      <Heart size={20} className={likedSongs.has(song.id) ? 'fill-emerald-500 text-emerald-500' : 'opacity-0 group-hover:opacity-100'} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Artists */}
          {results.artists.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Artists</h2>
              <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
                {results.artists.map(artist => (
                  <div key={artist.id} className="bg-[#181818] p-4 rounded-md hover:bg-[#282828] transition-colors cursor-pointer group min-w-[160px] flex flex-col items-center">
                    <img src={artist.image_url} alt={artist.name} className="w-32 h-32 rounded-full object-cover mb-4 shadow-[0_8px_24px_rgba(0,0,0,0.5)]" />
                    <h3 className="font-bold truncate w-full text-center mb-1">{artist.name}</h3>
                    <span className="text-sm text-gray-400">Artist</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {results.songs.length === 0 && results.artists.length === 0 && (
             <div className="text-center text-gray-400 mt-20">
               <h3 className="text-xl font-semibold mb-2">No results found for "{query}"</h3>
               <p>Please make sure your words are spelled correctly, or use fewer or different keywords.</p>
             </div>
          )}
        </div>
      )}

      {!isSearching && !results && query.length === 0 && (
        <div>
          {/* Browse All */}
          <h2 className="text-2xl font-bold mb-6 mt-4">Browse All</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {['Podcasts', 'Live Events', 'Made For You', 'New Releases', 'Pop', 'Hip-Hop', 'Rock', 'Latin', 'Workout', 'Chill'].map((category, i) => (
              <div 
                key={i} 
                onClick={() => setQuery(category)}
                className={`aspect-square rounded-xl p-4 font-bold text-xl relative overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform bg-gradient-to-br shadow-lg ${getCategoryColor(i)}`}
              >
                <h3 className="font-bold text-xl text-white">{category}</h3>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-black/20 rounded-full rotate-12"></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const getCategoryColor = (index: number) => {
  const colors = [
    'from-red-600 to-red-800',
    'from-blue-600 to-blue-800',
    'from-green-600 to-green-800',
    'from-purple-600 to-purple-800',
    'from-yellow-600 to-yellow-800',
    'from-pink-600 to-pink-800',
    'from-indigo-600 to-indigo-800',
    'from-orange-600 to-orange-800',
    'from-teal-600 to-teal-800',
    'from-cyan-600 to-cyan-800',
  ];
  return colors[index % colors.length];
};

export default Search;
