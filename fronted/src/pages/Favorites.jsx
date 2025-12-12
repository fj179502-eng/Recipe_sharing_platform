import React, { useState, useEffect } from 'react';
import RecipeCard from '../components/RecipeCard';
import api from '../api/axios';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const res = await api.get('/users/favorites');
        setFavorites(res.data);
      } catch (err) {
        setError('Failed to load favorites');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, []);

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;

  return (
    <div>
      <h1 className="text-4xl font-bold text-green-800 mb-8">Your Favorite Recipes</h1>

      {favorites.length === 0 ? (
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <p className="text-gray-600 text-lg">You haven't saved any favorite recipes yet.</p>
          <a href="/recipes" className="inline-block mt-6 px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition">
            Browse Recipes
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {favorites.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;