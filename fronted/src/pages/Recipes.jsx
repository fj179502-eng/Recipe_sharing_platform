import React, { useState, useEffect } from 'react';
import RecipeCard from '../components/RecipeCard';
import api from '../api/axios';

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filter States
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    cuisine: '',
    diet: '',
    difficulty: '',
    sort: 'newest'
  });

  const fetchRecipes = async () => {
    setLoading(true);
    try {
      const params = {
        search,
        ...filters
      };
      // Remove empty filters
      Object.keys(params).forEach(key => params[key] === '' && delete params[key]);

      const res = await api.get('/recipes', { params });
      // Backend returns array directly now
      setRecipes(res.data);
    } catch (err) {
      setError('Failed to load recipes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, [filters]); // Refetch when filters change

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRecipes();
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-green-800 mb-8 text-center">Discover Recipes</h1>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-lg shadow-md mb-8">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 mb-4">
          <input
            type="text"
            placeholder="Search recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
          />
          <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
            Search
          </button>
        </form>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <select name="cuisine" onChange={handleFilterChange} className="px-3 py-2 border rounded">
            <option value="">All Cuisines</option>
            <option value="Italian">Italian</option>
            <option value="Indian">Indian</option>
            <option value="Mexican">Mexican</option>
            <option value="Asian">Asian</option>
          </select>
          <select name="diet" onChange={handleFilterChange} className="px-3 py-2 border rounded">
            <option value="">All Diets</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Vegan">Vegan</option>
            <option value="Gluten-Free">Gluten-Free</option>
            <option value="Keto">Keto</option>
          </select>
          <select name="difficulty" onChange={handleFilterChange} className="px-3 py-2 border rounded">
            <option value="">Any Difficulty</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
          <select name="sort" onChange={handleFilterChange} className="px-3 py-2 border rounded">
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="cooking_time">Cooking Time</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center mt-10">Loading...</div>
      ) : error ? (
        <div className="text-center mt-10 text-red-500">{error}</div>
      ) : recipes.length === 0 ? (
        <p className="text-center text-gray-500 text-xl">No recipes found matching your criteria.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Recipes;