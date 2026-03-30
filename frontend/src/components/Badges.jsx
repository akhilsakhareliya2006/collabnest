import React, { useState, useEffect } from 'react';
import { getMyBadges, getUserBadges } from '../services/badgeApi';
import { toast } from 'react-hot-toast';

const Badges = ({ userId = null }) => {
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBadges = async () => {
      setLoading(true);
      try {
        let response;
        if (userId) {
          response = await getUserBadges(userId);
        } else {
          response = await getMyBadges();
        }

        if (response && response.success) {
          setBadges(response.data);
        }
      } catch (err) {
        console.error('Error fetching badges', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBadges();
  }, [userId]);

  if (loading) {
    return (
      <div className="flex justify-center p-6">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
<div className="bg-white rounded-2xl shadow-lg border-4 border-double border-blue-900 p-6 lg:min-h-[500px] hover:border-blue-400 transition">
    <div className=" flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
        <h3 className="text-xl font-black text-slate-800 flex items-center gap-3">
          <span className="p-2 bg-indigo-50 text-indigo-600 rounded-lg shadow-sm">🏆</span> My Badges
        </h3>
        <span className=" text-sm font-semibold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">{badges.length} Earned</span>
      </div>

      {badges.length === 0 ? (
        <div className=" flex flex-col items-center justify-center h-full min-h-[300px] text-center p-6 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
          <div className="text-4xl opacity-50 mb-3 grayscale">🏅</div>
          <p className="text-slate-500 font-medium">No badges earned yet.</p>
          <p className="text-slate-400 text-sm mt-1">Participate in projects to unlock them!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {badges.map((userBadge) => (
            <div
              key={userBadge._id}
              className="group flex items-start p-4 rounded-xl border border-slate-100 bg-gradient-to-br from-white to-slate-50 hover:to-indigo-50 hover:border-indigo-100 hover:shadow-md transition-all duration-300 relative overflow-hidden"
            >
              {/* Decorative absolute background for subtle gamification feel */}
              <div className="absolute -right-4 -top-4 w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500 ease-in-out pointer-events-none"></div>

              <div className="text-4xl mr-4 z-10 drop-shadow-sm group-hover:scale-110 transition-transform duration-300">
                {userBadge.badge.icon}
              </div>
              <div className="z-10">
                <h4 className="font-bold text-slate-800 tracking-tight group-hover:text-indigo-700 transition-colors">
                  {userBadge.badge.name}
                </h4>
                <p className="text-sm text-slate-500 mt-1 leading-snug">
                  {userBadge.badge.description}
                </p>
                <div className="text-xs text-slate-400 mt-3 font-medium">
                  Earned {new Date(userBadge.awardedAt).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Badges;
