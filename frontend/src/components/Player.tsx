import { useEffect, useRef } from 'react';
import { usePlayerStore } from '../store/usePlayerStore';
import { Play, Pause, SkipBack, SkipForward, Volume2, Repeat, Shuffle, Heart } from 'lucide-react';

const formatTime = (seconds: number) => {
  if (!seconds || isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const Player = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const { 
    currentSong, isPlaying, volume, progress, duration, isShuffle, isRepeat, likedSongs,
    setIsPlaying, playNext, playPrevious, setVolume, setProgress, setDuration,
    toggleShuffle, toggleRepeat, toggleLike
  } = usePlayerStore();

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Audio play error", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSong]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setProgress(time);
    }
  };

  if (!currentSong) {
    return (
      <div className="h-24 bg-black border-t border-gray-800 flex items-center justify-center text-gray-500 z-50 absolute bottom-0 w-full">
        Select a song to play
      </div>
    );
  }

  return (
    <div className="h-24 bg-black border-t border-gray-800 flex items-center justify-between px-4 z-50 absolute bottom-0 w-full">
      <audio 
        ref={audioRef}
        src={currentSong.audio_url}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={playNext}
      />
      
      {/* Track Info */}
      <div className="flex items-center gap-4 w-[30%]">
        <img src={currentSong.album?.cover_url || "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=400&auto=format&fit=crop"} alt={currentSong.title} className="w-14 h-14 rounded-md object-cover" />
        <div>
          <h4 className="text-white text-sm font-semibold hover:underline cursor-pointer">{currentSong.title}</h4>
          <p className="text-xs text-gray-400 hover:underline cursor-pointer">{currentSong.artist?.name || 'Unknown Artist'}</p>
        </div>
        <button 
          onClick={() => currentSong && toggleLike(currentSong.id)}
          className="text-gray-400 hover:text-white transition-colors ml-4"
        >
          <Heart size={20} className={currentSong && likedSongs.has(currentSong.id) ? 'fill-emerald-500 text-emerald-500' : ''} />
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center max-w-[40%] w-full">
        <div className="flex items-center gap-6 mb-2">
          <button onClick={toggleShuffle} className={`hidden md:block transition-colors ${isShuffle ? 'text-emerald-500' : 'text-gray-400 hover:text-white'}`}>
            <Shuffle size={20} />
          </button>
          <button onClick={playPrevious} className="text-gray-400 hover:text-white transition-colors">
            <SkipBack size={24} fill="currentColor" />
          </button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <Pause size={18} className="text-black" fill="black" />
            ) : (
              <Play size={18} className="text-black ml-1" fill="black" />
            )}
          </button>
          <button onClick={playNext} className="text-gray-400 hover:text-white transition-colors">
            <SkipForward size={24} fill="currentColor" />
          </button>
          <button onClick={toggleRepeat} className={`hidden md:block transition-colors ${isRepeat ? 'text-emerald-500' : 'text-gray-400 hover:text-white'}`}>
            <Repeat size={20} />
          </button>
        </div>
        
        <div className="flex items-center gap-2 w-full">
          <span className="text-xs text-gray-400 min-w-[40px] text-right">{formatTime(progress)}</span>
          <input 
            type="range" 
            min={0} 
            max={duration || 100} 
            value={progress}
            onChange={handleSeek}
            className="w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-emerald-500 hover:bg-emerald-500 transition-colors"
          />
          <span className="text-xs text-gray-400 min-w-[40px]">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Volume & Extra */}
      <div className="flex items-center justify-end gap-4 w-[30%]">
        <Volume2 size={20} className="text-gray-400" />
        <input 
          type="range" 
          min={0} 
          max={1} 
          step={0.01}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="w-24 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-emerald-500"
        />
      </div>
    </div>
  );
};

export default Player;
