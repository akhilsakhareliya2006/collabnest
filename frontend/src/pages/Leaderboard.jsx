import React, { useState, useEffect } from 'react';
import { getLeaderboardData } from '../services/leaderboardApi';
import Loading from '../components/common/Loading';
import { useAuth } from '../context/AuthContext';

const Leaderboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await getLeaderboardData();
        if (response && response.success) {
          setUsers(response.data);
        }
      } catch (error) {
        console.error('Failed to load leaderboard', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchLeaderboard();
  }, []);

  if (loading) return <Loading />;

  const topThree = users.slice(0, 3);
  const restUsers = users.slice(3);

  const getPodiumBadge = (index) => {
    if (index === 0) return { icon: '🥇', label: '1st', bg: 'from-yellow-400 to-yellow-600', ring: 'ring-yellow-400' };
    if (index === 1) return { icon: '🥈', label: '2nd', bg: 'from-gray-300 to-gray-400', ring: 'ring-gray-300' };
    if (index === 2) return { icon: '🥉', label: '3rd', bg: 'from-amber-600 to-amber-800', ring: 'ring-amber-600' };
    return null;
  };

  return (
    <div className="m-8 space-y-8 animate-fade-in pb-12">
      {/* Header section */}
      <div className="card bg-blue-900 rounded-2xl border-0 shadow-2xl text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
        <div className="relative z-10">
          <h1 className="text-4xl font-black mb-3 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-white to-blue-200">
            Leaderboard
          </h1>
          <p className="text-white-100 max-w-2xl text-lg font-medium opacity-90">
            Rankings are determined by total Gamification points, broken down by badges earned and projects completed.
          </p>
        </div>
      </div>

      {users.length === 0 ? (
        <div className="text-center bg-white p-12 rounded-2xl border border-dashed border-gray-300 mt-6 shadow-sm">
          <div className="text-6xl mb-4 opacity-50">👥</div>
          <h3 className="text-2xl font-bold text-gray-700">No Participants Yet</h3>
          <p className="text-gray-500 mt-2">Finish a project or start chatting to claim the #1 spot!</p>
        </div>
      ) : (
        <>
          {/* Top 3 Podium Section */}
          {(topThree.length > 0) && (
            <div className="flex flex-col md:flex-row justify-center items-end gap-6 mb-12 mt-16 px-4">
               {/* 2nd Place (Renders first on desktop but visually shifted via order) */}
               {topThree[1] && (
                 <div className="w-full md:w-1/3 max-w-sm flex-1 transform translate-y-4 md:order-1 order-2">
                    <PodiumCard user={topThree[1]} podium={getPodiumBadge(1)} currentUser={currentUser} />
                 </div>
               )}

               {/* 1st Place (Center) */}
               {topThree[0] && (
                 <div className="w-full md:w-1/3 max-w-sm flex-1 z-10 transform md:-translate-y-8 md:order-2 order-1 shadow-2xl rounded-2xl">
                    <PodiumCard user={topThree[0]} podium={getPodiumBadge(0)} isChampion currentUser={currentUser} />
                 </div>
               )}

               {/* 3rd Place */}
               {topThree[2] && (
                 <div className="w-full md:w-1/3 max-w-sm flex-1 transform translate-y-8 md:order-3 order-3">
                    <PodiumCard user={topThree[2]} podium={getPodiumBadge(2)} currentUser={currentUser} />
                 </div>
               )}
            </div>
          )}

          {/* Rest of the users List */}
          {restUsers.length > 0 && (
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
               <div className="px-6 py-5 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
                 <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                   <span>📊</span> Ranking Standings
                 </h3>
                 <span className="text-sm font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">{users.length} Total Students</span>
               </div>
               <div className="overflow-x-auto">
                 <table className="w-full text-left border-collapse">
                   <thead>
                     <tr className="bg-white border-b border-gray-100 text-gray-500 text-sm uppercase tracking-wider">
                       <th className="py-4 px-6 font-bold w-16 text-center">Rank</th>
                       <th className="py-4 px-6 font-bold">Student</th>
                       <th className="py-4 px-6 font-bold text-center">Projects</th>
                       <th className="py-4 px-6 font-bold text-center">Badges</th>
                       <th className="py-4 px-6 font-bold text-right">Points</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-50">
                     {restUsers.map((u, index) => {
                        const rank = index + 4; // since slice(3)
                        const isMe = currentUser?._id === u._id;
                        
                        return (
                          <tr key={u._id} className={`transition-all hover:bg-gray-50/80 ${isMe ? 'bg-blue-50/50 hover:bg-blue-50' : ''}`}>
                            <td className="py-4 px-6 text-center">
                              <span className="text-gray-400 font-bold text-lg">#{rank}</span>
                            </td>
                            <td className="py-4 px-6">
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 shrink-0 bg-gradient-to-tr from-indigo-100 to-blue-50 rounded-full flex items-center justify-center font-bold text-indigo-600 border border-indigo-200">
                                                { (u.profileImage || u.avatar) ? <img src={u.profileImage || u.avatar} alt="avatar" className="h-10 w-10 rounded-full object-cover" /> : (u.name ? u.name.charAt(0).toUpperCase() : 'U') }
                                </div>
                                <div>
                                  <div className="font-bold text-gray-900 flex items-center gap-2">
                                     {u.name}
                                     {isMe && <span className="text-xs bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded-full">You</span>}
                                  </div>
                                  <div className="text-sm text-gray-500">{u.department}</div>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-6 text-center">
                               <span className="inline-flex items-center justify-center bg-gray-100 text-gray-700 px-3 py-1 rounded-lg font-semibold min-w-[50px]">
                                 {u.completedProjects}
                               </span>
                            </td>
                            <td className="py-4 px-6 text-center">
                               <span className="inline-flex items-center justify-center bg-orange-50 text-orange-600 border border-orange-100 px-3 py-1 rounded-lg font-semibold min-w-[50px] gap-1.5">
                                 🎖️ {u.badgeCount}
                               </span>
                            </td>
                            <td className="py-4 px-6 text-right">
                               <div className="text-lg font-black text-indigo-700">{u.points}</div>
                            </td>
                          </tr>
                        );
                     })}
                   </tbody>
                 </table>
               </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

// Extracted Podium component to render Gold/Silver/Bronze tiers cleanly
const PodiumCard = ({ user, podium, isChampion = false, currentUser }) => {
  const isMe = currentUser?._id === user._id;

  return (
    <div className={`
        elative flex flex-col items-center bg-white rounded-3xl p-6 transition-all duration-300 hover:-translate-y-2
      ${isChampion ? 'shadow-[0_20px_50px_-12px_rgba(0,0,0,0.2)] border-2 border-yellow-400/50 py-10 z-10' : 'shadow-xl border border-gray-100'}
      ${isMe ? 'ring-2 ring-blue-400 bg-blue-50/30' : ''}
    `}>
      {/* Crown Banner over Champion */}
      {isChampion && (
        <div className="absolute -top-6 bg-gradient-to-r from-yellow-400 to-amber-500 text-white font-black px-6 py-1.5 rounded-full shadow-lg border border-yellow-300 flex items-center gap-2">
          <span>👑</span> GRAND CHAMPION
        </div>
      )}

      {isMe && !isChampion && (
         <div className="absolute -top-3 right-4 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
            YOU
         </div>
      )}

      {/* Profile & Avatar */}
      <div className={`relative mb-4 ${isChampion ? 'mt-4' : ''}`}>
        <div className={`
           flex items-center justify-center rounded-full bg-slate-100 shadow-inner
           ${isChampion ? 'h-28 w-28 text-4xl' : 'h-20 w-20 text-2xl'}
           ring-4 ${podium.ring} ring-offset-4
        `}>
                {(user.profileImage || user.avatar) ? <img src={user.profileImage || user.avatar} className="rounded-full object-cover w-full h-full" alt="avatar"/> : <span className="font-black text-slate-400">{user.name ? user.name.charAt(0) : 'U'}</span>}
        </div>
        
        {/* Render Emoji directly over Avatar */}
        <div className={`absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-md ${isChampion ? '-mr-2 -mb-2' : '-mr-3 -mb-2 scale-90'}`}>
           <span className="text-3xl filter drop-shadow">{podium.icon}</span>
        </div>
      </div>

      <h3 className={`font-black text-gray-900 text-center line-clamp-1 ${isChampion ? 'text-2xl mt-2' : 'text-xl'}`}>
        {user.name}
      </h3>
      <p className="text-sm text-gray-500 font-medium mb-5">{user.department}</p>

      {/* Stats container */}
      <div className={`w-full bg-slate-50 rounded-2xl p-4 border-2 border-dashed border-blue-900 flex flex-col items-center justify-center ${isChampion ? 'bg-gradient-to-b from-yellow-50/50 to-white border-yellow-500' : ''}`}>
         <div className="text-xs font-bold text-gray-700 uppercase tracking-widest mb-1">Total Score</div>
         <div className={`font-black ${isChampion ? 'text-5xl text-transparent bg-clip-text bg-gradient-to-br from-yellow-500 to-amber-700' : 'text-4xl text-indigo-900'}`}>{user.points}</div>
         
         <div className="flex w-full justify-between items-center mt-4 pt-4 border-t border-slate-200">
            <div className="text-center w-1/2 border-r border-slate-200">
               <div className="text-[10px] font-bold text-gray-700 uppercase">Projects</div>
               <div className="font-black text-gray-800 text-lg">{user.completedProjects}</div>
            </div>
            <div className="text-center w-1/2">
               <div className="text-[10px] font-bold text-gray-700 uppercase">Badges</div>
               <div className="font-black text-orange-600 text-lg">{user.badgeCount}</div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Leaderboard;
