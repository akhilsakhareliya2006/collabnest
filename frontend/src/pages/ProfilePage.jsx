import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import ProfileImageUploader from '../components/ProfileImageUploader.jsx';

const ProfilePage = () => {
  const { user } = useAuth();

  if (!user) return <div className="p-8">Please login to view your profile.</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg p-6 md:flex md:items-center gap-6">
        <div className="md:w-1/3 flex flex-col items-center">
          <ProfileImageUploader size={140} />
        </div>
        <div className="md:flex-1 mt-4 md:mt-0">
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-sm text-gray-500">{user.email}</p>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs uppercase text-gray-400">Role</div>
              <div className="font-medium">{user.role}</div>
            </div>
            <div>
              <div className="text-xs uppercase text-gray-400">Department</div>
              <div className="font-medium">{user.department || '-'}</div>
            </div>
            <div>
              <div className="text-xs uppercase text-gray-400">Points</div>
              <div className="font-medium">{user.points}</div>
            </div>
            <div>
              <div className="text-xs uppercase text-gray-400">Projects</div>
              <div className="font-medium">{user.completedProjects}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-bold mb-2">About</h3>
        <p className="text-gray-600">{user.bio || 'No bio yet.'}</p>
      </div>
    </div>
  );
};

export default ProfilePage;
