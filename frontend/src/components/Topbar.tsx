import { ChevronLeft, ChevronRight, User, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import AuthModal from './AuthModal';
import { usePlayerStore } from '../store/usePlayerStore';

const Topbar = () => {
  const navigate = useNavigate();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [user, setUser] = useState<any>(null);

  const fetchUser = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const response = await api.get('/auth/me');
        setUser(response.data);
        await usePlayerStore.getState().fetchLikedSongs();
      } catch (error) {
        localStorage.removeItem('token');
        setUser(null);
      }
    } else {
      setUser(null);
    }
  };

  useEffect(() => {
    fetchUser();
    
    // Listen for custom auth event
    const handleAuthChange = () => {
      fetchUser();
    };
    
    window.addEventListener('auth-change', handleAuthChange);
    return () => window.removeEventListener('auth-change', handleAuthChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.dispatchEvent(new Event('auth-change'));
  };

  const openAuth = (login: boolean) => {
    setIsLogin(login);
    setIsAuthOpen(true);
  };

  return (
    <div className="h-16 bg-transparent flex items-center justify-between px-6 z-20">
      <div className="flex gap-2">
        <button 
          onClick={() => navigate(-1)}
          className="w-8 h-8 rounded-full bg-black/50 flex items-center justify-center hover:bg-black transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={() => navigate(1)}
          className="w-8 h-8 rounded-full bg-black/50 flex items-center justify-center hover:bg-black transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>
      
      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold hidden md:block">{user.username}</span>
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform overflow-hidden">
               {user.profile?.avatar_url ? (
                 <img src={user.profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
               ) : (
                 <User size={16} className="text-emerald-500" />
               )}
            </div>
            <button 
              onClick={handleLogout}
              className="text-gray-400 hover:text-white transition-colors"
              title="Log out"
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <>
            <button 
              onClick={() => openAuth(false)}
              className="text-gray-300 hover:text-white hover:scale-105 font-bold text-sm tracking-wide transition-all px-4 py-2"
            >
              Sign up
            </button>
            <button 
              onClick={() => openAuth(true)}
              className="bg-white text-black hover:scale-105 rounded-full px-8 py-3 font-bold text-sm tracking-wide transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]"
            >
              Log in
            </button>
          </>
        )}
      </div>

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        defaultIsLogin={isLogin} 
      />
    </div>
  );
};

export default Topbar;
