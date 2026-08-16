import { useState, useEffect } from 'react';
import api from '../services/api';
import { Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Library = () => {
  const [activeTab, setActiveTab] = useState('playlists');
  const [items, setItems] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLibrary = async () => {
      try {
        let response;
        if (activeTab === 'playlists') {
          response = await api.get('/playlists');
        } else if (activeTab === 'artists') {
          response = await api.get('/artists');
        } else if (activeTab === 'albums') {
          response = await api.get('/albums');
        }
        setItems(response?.data || []);
      } catch (error) {
        console.error("Failed to fetch library", error);
      }
    };
    fetchLibrary();
  }, [activeTab]);

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white tracking-tight">Your Library</h1>
        <div className="flex gap-4">
          <button 
            onClick={() => setActiveTab('playlists')}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${activeTab === 'playlists' ? 'bg-white text-black' : 'bg-white/10 hover:bg-white/20 text-white'}`}
          >
            Playlists
          </button>
          <button 
            onClick={() => setActiveTab('artists')}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${activeTab === 'artists' ? 'bg-white text-black' : 'bg-white/10 hover:bg-white/20 text-white'}`}
          >
            Artists
          </button>
          <button 
            onClick={() => setActiveTab('albums')}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${activeTab === 'albums' ? 'bg-white text-black' : 'bg-white/10 hover:bg-white/20 text-white'}`}
          >
            Albums
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {activeTab === 'playlists' && (
          <div 
            onClick={() => navigate('/playlist/liked')}
            className="col-span-2 bg-gradient-to-br from-indigo-600 to-blue-400 p-6 rounded-md hover:scale-[1.02] transition-transform cursor-pointer relative group flex flex-col justify-end"
          >
            <h2 className="text-3xl font-bold mb-2">Liked Songs</h2>
            <p className="font-medium text-white/80">Your favorite tracks</p>
            <button className="absolute bottom-4 right-4 w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg hover:scale-105 hover:bg-emerald-400 transition-all opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hidden md:flex">
              <Play fill="black" className="text-black ml-1" size={24} />
            </button>
          </div>
        )}

        {items.map((item) => {
           const id = item.id;
           let route = `/playlist/${id}`;
           let name = item.name || item.title;
           let image = item.cover_url || item.image_url || "https://images.unsplash.com/photo-1499540633125-484965b60031?q=80&w=400&auto=format&fit=crop";
           let subtext = '';
           let isArtist = false;

           if (activeTab === 'playlists') {
             subtext = `By ${item.creator?.username || 'Spotify'}`;
           } else if (activeTab === 'artists') {
             route = `/artist/${id}`;
             subtext = 'Artist';
             isArtist = true;
           } else if (activeTab === 'albums') {
             route = `/album/${id}`;
             subtext = `By ${item.artist?.name || 'Spotify'}`;
           }

           return (
            <div 
              key={id} 
              onClick={() => navigate(route)}
              className="bg-[#181818] p-4 rounded-md hover:bg-[#282828] transition-colors cursor-pointer group"
            >
              <div className={`w-full aspect-square bg-gray-800 mb-4 shadow-[0_8px_24px_rgba(0,0,0,0.5)] relative overflow-hidden ${isArtist ? 'rounded-full' : 'rounded-md'}`}>
                <img src={image} alt={name} className="w-full h-full object-cover" />
                <button className="absolute bottom-2 right-2 w-12 h-12 bg-emerald-500 rounded-full items-center justify-center shadow-lg hover:scale-105 hover:bg-emerald-400 transition-all opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hidden md:flex z-10">
                  <Play fill="black" className="text-black ml-1" size={24} />
                </button>
              </div>
              <h3 className="font-bold truncate mb-1">{name}</h3>
              <p className="text-sm text-gray-400 line-clamp-2 leading-snug font-medium">{subtext}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Library;
