import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import Player from '../components/Player';
import FriendActivity from '../components/FriendActivity';

const MainLayout = () => {
  return (
    <div className="flex h-screen bg-black text-white overflow-hidden font-sans selection:bg-emerald-500/30 relative">
      <Sidebar />
      <div className="flex-1 flex flex-col bg-slate-900 overflow-hidden relative rounded-lg m-2 z-0">
        {/* Soft gradient background for the main content area */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/20 to-slate-900 pointer-events-none z-0"></div>
        <div className="relative z-10 flex-1 flex flex-col overflow-hidden">
          <Topbar />
          <main className="flex-1 overflow-y-auto custom-scrollbar pb-32">
            <Outlet />
          </main>
        </div>
      </div>
      
      <FriendActivity />
      
      <Player />
    </div>
  );
};

export default MainLayout;
