import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

const ArtistView = () => {
  const { id } = useParams();
  const [artist, setArtist] = useState<any>(null);

  useEffect(() => {
    const fetchArtist = async () => {
      try {
        const response = await api.get(`/artists/${id}`);
        setArtist(response.data);
      } catch (error) {
        console.error("Failed to fetch artist", error);
      }
    };
    if (id) fetchArtist();
  }, [id]);

  if (!artist) return <div className="p-8 text-white font-semibold">Loading...</div>;

  return (
    <div className="animate-in fade-in duration-500">
      <div className="h-64 md:h-80 relative overflow-hidden bg-gradient-to-b from-gray-700 to-slate-900 flex items-end p-6 md:p-8">
        <div className="absolute inset-0 z-0 opacity-40">
           <img src={artist.image_url} alt={artist.name} className="w-full h-full object-cover" />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
        </div>
        <div className="relative z-10">
          {artist.verified && <div className="flex items-center gap-2 text-sm font-semibold text-white mb-2">
             <span className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-xs">✓</span> Verified Artist
          </div>}
          <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-4">{artist.name}</h1>
          <p className="text-gray-300 font-medium">1,234,567 monthly listeners</p>
        </div>
      </div>
      
      <div className="p-6 md:p-8">
        <h2 className="text-2xl font-bold mb-4">About</h2>
        <p className="text-gray-400 max-w-2xl leading-relaxed">{artist.bio || 'No biography available.'}</p>
      </div>
    </div>
  );
};

export default ArtistView;
