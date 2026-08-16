import { useState } from 'react';
import { Bot, Sparkles, Wand2 } from 'lucide-react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const AIFeatures = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    try {
      const response = await api.post('/ai/generate-playlist', { prompt });
      if (response.data?.id) {
        navigate(`/playlist/${response.data.id}`);
      }
    } catch (error) {
      console.error("Failed to generate AI playlist", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDJ = async () => {
    try {
      const response = await api.get('/ai/dj');
      alert(response.data.dj_commentary + "\nNext Track: " + response.data.next_track?.title);
    } catch (error) {
      console.error("Failed to start AI DJ", error);
    }
  };

  return (
    <div className="p-6 md:p-8 animate-in fade-in duration-500">
      <div className="mb-10 text-center max-w-2xl mx-auto mt-10">
        <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
          <Wand2 size={40} className="text-emerald-500" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">AI Magic</h1>
        <p className="text-gray-400 text-lg">Experience music tailored exactly to your mood, activity, and taste.</p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Playlist Generator */}
        <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 p-8 rounded-xl border border-white/5 hover:border-white/10 transition-colors shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="text-indigo-400" size={28} />
            <h2 className="text-2xl font-bold">AI Playlist Generator</h2>
          </div>
          <p className="text-gray-300 mb-6">Describe what you want to listen to and our AI will curate the perfect mix for you.</p>
          
          <textarea 
            className="w-full h-32 bg-black/50 border border-gray-700 rounded-lg p-4 text-white focus:outline-none focus:border-indigo-500 resize-none mb-4"
            placeholder="E.g., A relaxing 2-hour mix for a late night drive in the rain..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          
          <button 
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-full font-bold transition-colors flex items-center justify-center gap-2 shadow-lg"
          >
            {isGenerating ? "Generating Magic..." : "Create Playlist"}
          </button>
        </div>
        
        {/* AI DJ */}
        <div className="bg-gradient-to-br from-emerald-900/40 to-teal-900/40 p-8 rounded-xl border border-white/5 hover:border-white/10 transition-colors shadow-2xl flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <Bot className="text-emerald-400" size={28} />
            <h2 className="text-2xl font-bold">AI DJ</h2>
          </div>
          <p className="text-gray-300 mb-6 flex-1">Your personal DJ knows exactly what you love. It seamlessly mixes tracks and provides commentary tailored to your taste profile.</p>
          
          <button 
            onClick={handleDJ}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full font-bold transition-colors flex items-center justify-center gap-2 shadow-lg mt-auto"
          >
            Start DJ Session
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIFeatures;
