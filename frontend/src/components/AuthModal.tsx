import { useState } from 'react';
import { X, Mail, Lock, User } from 'lucide-react';
import api from '../services/api';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultIsLogin?: boolean;
}

const AuthModal = ({ isOpen, onClose, defaultIsLogin = true }: AuthModalProps) => {
  const [isLogin, setIsLogin] = useState(defaultIsLogin);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        const formData = new URLSearchParams();
        formData.append('username', email); 
        formData.append('password', password);
        
        const response = await api.post('/auth/login', formData, {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        });
        localStorage.setItem('token', response.data.access_token);
        window.dispatchEvent(new Event('auth-change'));
        onClose();
      } else {
        await api.post('/auth/register', { email, password, username });
        const formData = new URLSearchParams();
        formData.append('username', username);
        formData.append('password', password);
        const loginRes = await api.post('/auth/login', formData, {
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        localStorage.setItem('token', loginRes.data.access_token);
        window.dispatchEvent(new Event('auth-change'));
        onClose();
      }
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#121212] rounded-2xl w-full max-w-md p-8 relative border border-gray-800 shadow-2xl animate-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white tracking-tight mb-2">
            {isLogin ? 'Welcome back' : 'Join Spotify'}
          </h2>
          <p className="text-gray-400">
            {isLogin ? 'Log in to your account.' : 'Sign up to start listening.'}
          </p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm mb-6 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {!isLogin && (
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full bg-[#2a2a2a] text-white rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-emerald-500 transition-shadow"
              />
            </div>
          )}
          
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder={isLogin ? "Email or username" : "Email"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-[#2a2a2a] text-white rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-emerald-500 transition-shadow"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-[#2a2a2a] text-white rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-emerald-500 transition-shadow"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="mt-4 bg-emerald-500 text-black font-bold py-3 rounded-full hover:bg-emerald-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Please wait...' : (isLogin ? 'Log In' : 'Sign Up')}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
            className="text-white font-bold hover:underline"
          >
            {isLogin ? 'Sign up for Spotify' : 'Log in here'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
