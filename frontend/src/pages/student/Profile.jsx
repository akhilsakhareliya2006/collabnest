import { useState, useEffect } from 'react';
import api from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import toast from 'react-hot-toast';
import { UserIcon } from '../../components/common/Icons.jsx';
import Badges from '../../components/Badges.jsx';
import ProfileImageUploader from '../../components/ProfileImageUploader.jsx';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    department: '',
    year: '',
    skills: '',
    bio: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        department: user.department || '',
        year: user.year || '',
        skills: user.skills?.join(', ') || '',
        bio: user.bio || ''
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = {
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
        year: formData.year ? parseInt(formData.year) : undefined
      };

      const response = await api.put('/users/profile', data);
      updateUser(response.user);
      toast.success('Profile updated successfully!');
    } catch (error) {
      // Error handled by interceptor
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" m-8 space-y-6">
      <div className="card bg-blue-900/100 backdrop-blur-lg rounded-2xl border border-white/10 shadow-xl text-white">
        <div className="flex items-center gap-4 justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
              <UserIcon className="w-6 h-6" />
            </span>
            <div>
              <h1 className="text-3xl font-bold">My Profile</h1>
              <p className="text-white mt-1">Keep your academic profile complete to find better team matches.</p>
            </div>
          </div>
          <div className="hidden sm:block">
            <ProfileImageUploader size={64} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Side: Profile Form */}
        <form onSubmit={handleSubmit} className="card space-y-5 lg:col-span-2 shadow-lg border border-slate-100">
          <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            required
            className="input-field"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Email
          </label>
          <input
            type="email"
            disabled
            className="input-field bg-gray-100 dark:bg-gray-700"
            value={user?.email || ''}
          />
          <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Department *
          </label>
          <input
            type="text"
            name="department"
            required
            className="input-field"
            value={formData.department}
            onChange={handleChange}
          />
        </div>

        {user?.role === 'student' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Year *
            </label>
            <select
              name="year"
              required
              className="input-field"
              value={formData.year}
              onChange={handleChange}
            >
              <option value="">Select year</option>
              <option value="1">1st Year</option>
              <option value="2">2nd Year</option>
              <option value="3">3rd Year</option>
              <option value="4">4th Year</option>
            </select>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Skills (comma-separated) *
          </label>
          <input
            type="text"
            name="skills"
            required
            className="input-field"
            placeholder="e.g., React, Node.js, MongoDB"
            value={formData.skills}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Bio
          </label>
          <textarea
            name="bio"
            rows="4"
            className="input-field"
            placeholder="Tell us about yourself..."
            value={formData.bio}
            onChange={handleChange}
          />
        </div>

        <button type="submit" disabled={loading} className=" bg-blue-900 border-2 border-dashed btn-primary w-full sm:w-auto mt-4 px-8 py-3 text-lg transition-transform hover:-translate-y-1">
          {loading ? 'Updating...' : 'Update Profile'}
        </button>
      </form>

      {/* Right Side: Gamification feature */}
      <div className="lg:col-span-1 lg:sticky lg:top-8 w-full z-10">
        <Badges />
      </div>
      </div>
    </div>
  );
};

export default Profile;

