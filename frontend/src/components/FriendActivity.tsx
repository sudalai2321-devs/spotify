import { UserPlus, User as UserIcon } from 'lucide-react';

const FriendActivity = () => {
  const friends = [
    { id: 1, name: 'Alex Johnson', song: 'Midnight City', artist: 'M83', time: '2 hr' },
    { id: 2, name: 'Sarah Chen', song: 'Levitating', artist: 'Dua Lipa', time: '4 hr' },
    { id: 3, name: 'Mike Ross', song: 'Starboy', artist: 'The Weeknd', time: '8 hr' },
  ];

  return (
    <aside className="w-72 bg-black flex flex-col h-full hidden xl:flex border-l border-gray-900 z-10 relative">
      <div className="p-6 pb-2">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-white font-bold tracking-tight">Friend Activity</h2>
          <button className="text-gray-400 hover:text-white transition-colors hover:bg-white/10 p-2 rounded-full">
            <UserPlus size={20} />
          </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto px-6 custom-scrollbar pb-32">
        <div className="flex flex-col gap-6">
          {friends.map(friend => (
            <div key={friend.id} className="flex gap-3 group cursor-pointer hover:bg-white/5 p-2 -mx-2 rounded-md transition-colors">
              <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center shrink-0">
                <UserIcon size={20} className="text-gray-400" />
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-gray-300 group-hover:text-white truncate transition-colors">{friend.name}</h3>
                  <span className="text-xs text-gray-500 whitespace-nowrap">{friend.time}</span>
                </div>
                <p className="text-xs text-gray-400 truncate group-hover:text-white transition-colors mt-1">{friend.song}</p>
                <p className="text-xs text-gray-500 truncate">E ⸱ {friend.artist}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-10 p-4 bg-gray-900 rounded-lg shadow-inner">
          <p className="text-gray-400 text-sm mb-4 leading-relaxed">
            Let friends and followers on Spotify see what you're listening to.
        </p>
          <button className="w-full mt-4 bg-white text-black text-sm font-bold py-2 rounded-full hover:scale-105 transition-transform shadow-lg">
            Settings
          </button>
        </div>
      </div>
    </aside>
  );
};

export default FriendActivity;
