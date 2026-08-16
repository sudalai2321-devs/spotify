import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Search, Library, PlusSquare, Heart, Music2 } from 'lucide-react';
import clsx from 'clsx';
import api from '../services/api';

const Sidebar = () => {
  const navigate = useNavigate();
  return (
    <aside className="w-64 bg-black flex flex-col h-full hidden md:flex">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8 cursor-pointer">
          <svg viewBox="0 0 24 24" fill="currentColor" height="32" width="32" className="text-white">
            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.84.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
          </svg>
          <span className="text-2xl font-bold text-white tracking-tight">Spotify</span>
        </div>
        
        <nav className="flex flex-col gap-4">
          <NavLink to="/" className={({isActive}) => clsx("flex items-center gap-4 text-sm font-semibold transition-colors", isActive ? "text-white" : "text-gray-400 hover:text-white")}>
            <Home size={24} />
            Home
          </NavLink>
          <NavLink to="/search" className={({isActive}) => clsx("flex items-center gap-4 text-sm font-semibold transition-colors", isActive ? "text-white" : "text-gray-400 hover:text-white")}>
            <Search size={24} />
            Search
          </NavLink>
          <NavLink to="/library" className={({isActive}) => clsx("flex items-center gap-4 text-sm font-semibold transition-colors", isActive ? "text-white" : "text-gray-400 hover:text-white")}>
            <Library size={24} />
            Your Library
          </NavLink>
          <NavLink to="/ai" className={({isActive}) => clsx("flex items-center gap-4 text-sm font-semibold transition-colors", isActive ? "text-white" : "text-gray-400 hover:text-white")}>
            <div className="bg-gradient-to-br from-indigo-500 to-purple-500 rounded p-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H5"/><path d="M16 10h-2"/><path d="M20 16h-2"/><path d="m9 9-1.5 1.5"/></svg>
            </div>
            AI Magic
          </NavLink>
        </nav>

        <div className="mt-10 flex flex-col gap-4">
          <button 
            onClick={async () => {
              try {
                const res = await api.post('/playlists/', {
                  name: `New Playlist #${Math.floor(Math.random() * 1000)}`,
                  description: 'My awesome new playlist',
                  cover_url: 'https://images.unsplash.com/photo-1493225457124-a1a2a5956093?q=80&w=400&auto=format&fit=crop',
                  is_public: true
                });
                navigate(`/playlist/${res.data.id}`);
              } catch (e) {
                console.error("Please login to create a playlist");
                // Could dispatch auth-change or show toast
              }
            }}
            className="flex items-center gap-4 text-sm font-semibold text-gray-400 hover:text-white transition-colors group"
          >
            <div className="bg-gray-400 group-hover:bg-white text-black p-1 rounded-sm transition-colors">
              <PlusSquare size={16} />
            </div>
            Create Playlist
          </button>
          <button 
            onClick={() => navigate('/library')}
            className="flex items-center gap-4 text-sm font-semibold text-gray-400 hover:text-white transition-colors group"
          >
            <div className="bg-gradient-to-br from-indigo-500 to-blue-300 p-1 rounded-sm opacity-80 group-hover:opacity-100 transition-opacity">
              <Heart size={16} className="text-white" fill="white" />
            </div>
            Liked Songs
          </button>
        </div>
      </div>
      <div className="mt-auto p-6 border-t border-gray-800">
        <div className="text-xs text-gray-500 hover:text-gray-300 cursor-pointer transition-colors">Legal ⸱ Privacy ⸱ Cookies</div>
      </div>
    </aside>
  );
};

export default Sidebar;
