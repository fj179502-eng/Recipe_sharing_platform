import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import RecipeCard from '../components/RecipeCard';

const UserProfile = () => {
    const { id } = useParams();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isFollowing, setIsFollowing] = useState(false);
    const currentUser = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                // Fetch public profile
                const res = await api.get(`/users/${id}`);
                setProfile(res.data);

                if (currentUser) {
                    const followingRes = await api.get('/users/profile');
                    const myFollowing = followingRes.data.following || [];
                    const isF = myFollowing.some(u => u.id === parseInt(id));
                    setIsFollowing(isF);
                }

            } catch (err) {
                setError('Failed to load user profile');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchProfile();
    }, [id, currentUser]);

    const handleFollow = async () => {
        try {
            const res = await api.post(`/users/follow/${id}`);
            setIsFollowing(res.data.following);

            setProfile(prev => ({
                ...prev,

            }));
        } catch (err) {
            console.error('Follow error', err);
        }
    };

    if (loading) return <div className="text-center mt-10">Loading...</div>;
    if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
    if (!profile) return <div className="text-center mt-10">User not found</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
                <div className="flex flex-col md:flex-row items-center gap-8">
                    <img
                        src={profile.avatar || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'}
                        alt={profile.username}
                        className="w-32 h-32 rounded-full object-cover border-4 border-green-500"
                    />
                    <div className="text-center md:text-left flex-1">
                        <div className="flex flex-col md:flex-row items-center gap-4 mb-2">
                            <h1 className="text-3xl font-bold text-green-800">{profile.username}</h1>
                            {currentUser && currentUser.id !== parseInt(id) && (
                                <button
                                    onClick={handleFollow}
                                    className={`px-6 py-2 rounded-full font-bold transition ${isFollowing
                                        ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                                        : 'bg-green-600 text-white hover:bg-green-700'
                                        }`}
                                >
                                    {isFollowing ? 'Unfollow' : 'Follow'}
                                </button>
                            )}
                        </div>
                        <p className="text-gray-600 mb-4">{profile.bio || 'No bio available.'}</p>

                        <div className="flex justify-center md:justify-start gap-8 text-center">
                            <div>
                                <div className="text-2xl font-bold text-green-700">{profile.recipes?.length || 0}</div>
                                <div className="text-xs text-gray-500 uppercase tracking-wide">Recipes</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-green-700">{profile.likes?.length || 0}</div>
                                <div className="text-xs text-gray-500 uppercase tracking-wide">Saved</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-green-700">{profile.followers?.length || 0}</div>
                                <div className="text-xs text-gray-500 uppercase tracking-wide">Followers</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-green-700">{profile.following?.length || 0}</div>
                                <div className="text-xs text-gray-500 uppercase tracking-wide">Following</div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-green-800 mb-6">Recipes by {profile.username}</h2>
            {profile.recipes && profile.recipes.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {profile.recipes.map(recipe => (
                        <RecipeCard key={recipe.id} recipe={recipe} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-10 bg-white rounded-xl shadow">
                    <p className="text-gray-500">No recipes shared yet.</p>
                </div>
            )}
        </div>
    );
};

export default UserProfile;
