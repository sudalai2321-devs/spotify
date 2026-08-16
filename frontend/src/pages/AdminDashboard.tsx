import { ShieldAlert, Users, Music, Activity } from 'lucide-react';

const AdminDashboard = () => {
  return (
    <div className="p-6 md:p-8 animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-10">
        <div className="w-16 h-16 bg-red-500/20 rounded-xl flex items-center justify-center">
          <ShieldAlert size={32} className="text-red-500" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Admin Dashboard</h1>
          <p className="text-gray-400">Platform overview and management.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-[#181818] p-6 rounded-xl border border-gray-800 flex items-center gap-4">
           <Users size={32} className="text-blue-500" />
           <div>
             <p className="text-sm text-gray-400">Total Users</p>
             <h3 className="text-2xl font-bold">12,453</h3>
           </div>
        </div>
        <div className="bg-[#181818] p-6 rounded-xl border border-gray-800 flex items-center gap-4">
           <Music size={32} className="text-emerald-500" />
           <div>
             <p className="text-sm text-gray-400">Total Tracks</p>
             <h3 className="text-2xl font-bold">54,231</h3>
           </div>
        </div>
        <div className="bg-[#181818] p-6 rounded-xl border border-gray-800 flex items-center gap-4">
           <Activity size={32} className="text-purple-500" />
           <div>
             <p className="text-sm text-gray-400">Active Streams</p>
             <h3 className="text-2xl font-bold">1,842</h3>
           </div>
        </div>
      </div>
      
      <div className="bg-[#181818] rounded-xl border border-gray-800 overflow-hidden">
        <div className="p-6 border-b border-gray-800 flex justify-between items-center">
          <h3 className="text-lg font-bold">Recent Users</h3>
          <button className="text-sm text-emerald-500 font-semibold hover:underline">View All</button>
        </div>
        <table className="w-full text-left text-sm text-gray-400">
          <thead className="bg-black/20 text-gray-300 uppercase font-semibold text-xs">
            <tr>
              <th className="px-6 py-4">Username</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Plan</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800 font-medium">
            {['alex_j', 'sarah_c', 'mike_r', 'emily_w', 'david_b'].map((user, i) => (
              <tr key={i} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 text-white">{user}</td>
                <td className="px-6 py-4">{user}@example.com</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs ${i % 2 === 0 ? 'bg-purple-500/20 text-purple-400' : 'bg-gray-700 text-gray-300'}`}>
                    {i % 2 === 0 ? 'Premium' : 'Free'}
                  </span>
                </td>
                <td className="px-6 py-4 text-emerald-500">Active</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
