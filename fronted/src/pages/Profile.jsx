import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/users/profile');
        setProfile(res.data);
      } catch (err) {
        setError('Failed to load profile');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
  if (!profile) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-green-800 mb-8">Your Profile</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-6 mb-6">
              <img
                src={profile.avatar || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'}
                alt={profile.username}
                className="w-24 h-24 rounded-full object-cover border-4 border-green-500"
              />
              <div>
                <h2 className="text-2xl font-bold">{profile.username}</h2>
                <p className="text-gray-500">Member since {new Date(profile.created_at).toLocaleDateString()}</p>
              </div>
            </div>

            <div className="space-y-4 border-t pt-6">
              <p><strong>Email:</strong> {profile.email}</p>
              <p><strong>Bio:</strong> {profile.bio || 'No bio added yet.'}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold mb-6 text-green-800 border-b pb-2">Stats Dashboard</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-lg text-center hover:bg-green-100 transition">
              <div className="text-2xl font-bold text-green-600 mb-1">{profile.recipes?.length || 0}</div>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Recipes Created</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg text-center hover:bg-green-100 transition">
              <div className="text-2xl font-bold text-green-600 mb-1">{profile.likes?.length || 0}</div>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Recipes Saved</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg text-center hover:bg-green-100 transition">
              <div className="text-2xl font-bold text-green-600 mb-1">{profile.followers?.length || 0}</div>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Followers</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg text-center hover:bg-green-100 transition">
              <div className="text-2xl font-bold text-green-600 mb-1">{profile.following?.length || 0}</div>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Following</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;