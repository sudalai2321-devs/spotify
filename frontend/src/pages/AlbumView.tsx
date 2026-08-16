import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

const AlbumView = () => {
  const { id } = useParams();
  const [album, setAlbum] = useState<any>(null);

  useEffect(() => {
    const fetchAlbum = async () => {
      try {
        const response = await api.get(`/albums/${id}`);
        setAlbum(response.data);
      } catch (error) {
        console.error("Failed to fetch album", error);
      }
    };
    if (id) fetchAlbum();
  }, [id]);

  if (!album) return <div className="p-8 text-white font-semibold">Loading...</div>;

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row items-end gap-6 p-6 md:p-8 bg-gradient-to-b from-purple-800/40 to-slate-900 pt-24">
        <img src={album.cover_url} alt={album.title} className="w-48 h-48 md:w-56 md:h-56 shadow-[0_12px_24px_rgba(0,0,0,0.5)] object-cover rounded-md" />
        <div className="flex flex-col gap-2 w-full">
          <span className="text-sm font-semibold uppercase tracking-wider text-white">Album</span>
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-4">{album.title}</h1>
          <div className="flex items-center gap-2 text-sm font-semibold mt-2">
            <span className="text-white hover:underline cursor-pointer">{album.artist?.name}</span>
            <span className="text-gray-400">• {new Date(album.release_date).getFullYear()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlbumView;
