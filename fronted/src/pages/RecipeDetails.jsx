import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

const RecipeDetails = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await api.get(`/recipes/${id}`);
        setRecipe(res.data);


        const user = JSON.parse(localStorage.getItem('user'));
        if (user && res.data.likes) {
          const isLiked = res.data.likes.some(like => like.user?.id === user.id || like.user_id === user.id);

          setLiked(isLiked);
        }
      } catch (err) {
        setError('Failed to load recipe details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  const handleLike = async () => {
    try {
      const res = await api.post(`/recipes/${id}/like`);
      setLiked(res.data.liked);
      // Optionally refresh stats or recipe data
    } catch (err) {
      console.error('Failed to toggle like', err);
    }
  };


  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem('user'));

  // Simplified ownership check
  const isOwner = recipe && currentUser && (
    recipe.user_id === currentUser.id ||
    recipe.user?.id === currentUser.id
  );

  // Debug log to help troubleshoot
  console.log('Ownership check:', {
    currentUserId: currentUser?.id,
    recipeUserId: recipe?.user?.id,
    recipeUserIdDirect: recipe?.user_id,
    isOwner
  });


  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this recipe? This action cannot be undone.')) {
      try {
        await api.delete(`/recipes/${id}`);
        navigate('/recipes');
      } catch (err) {
        console.error('Failed to delete recipe', err);
        alert('Failed to delete recipe');
      }
    }
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
  if (!recipe) return <div className="text-center mt-10">Recipe not found</div>;

  const image = recipe.photos && recipe.photos.length > 0
    ? recipe.photos[0]
    : 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

  // Safe parsing for steps and ingredients
  const safeParse = (value) => {
    if (Array.isArray(value)) return value;
    if (typeof value === 'string') {
      try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
    }
    return [];
  };

  const steps = safeParse(recipe.steps);
  const ingredients = safeParse(recipe.ingredients);

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden my-8">
      <div className="relative h-96 w-full">
        <img
          src={image}
          alt={recipe.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-8">
          <div className="flex justify-between items-end mb-2">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">{recipe.title}</h1>
              {recipe.user && (
                <Link to={`/users/${recipe.user.id}`} className="text-white/90 hover:text-white hover:underline text-lg">
                  by {recipe.user.username}
                </Link>
              )}
            </div>
            <div className="flex items-center gap-2">
              {isOwner && (
                <div className="flex gap-2 mr-4">
                  <button
                    onClick={() => navigate(`/edit-recipe/${id}`)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition shadow-md"
                  >
                    Edit
                  </button>
                  <button
                    onClick={handleDelete}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition shadow-md"
                  >
                    Delete
                  </button>
                </div>
              )}
              <button
                onClick={handleLike}
                className={`p-3 rounded-full transition flex items-center justify-center ${liked ? 'bg-red-500 text-white' : 'bg-white text-gray-400 hover:text-red-500'}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={liked ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
              <span className="text-white font-bold text-lg bg-black/30 px-3 py-1 rounded-full">
                {recipe.likes?.length || 0}
              </span>
            </div>
          </div>
          <div className="flex gap-4 text-white/90">
            <span className="bg-green-600 px-3 py-1 rounded-full text-sm font-semibold">
              {recipe.difficulty}
            </span>
            <span>⏱ {recipe.cooking_time} min</span>
            <span>🍽 {recipe.servings} servings</span>
          </div>
        </div>
      </div>

      <div className="p-8">
        <p className="text-gray-600 text-lg mb-8 italic border-l-4 border-green-500 pl-4">
          {recipe.description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-6 text-green-800">Instructions</h2>
            <div className="space-y-6">
              {steps.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <p className="text-gray-700 mt-1">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl h-fit">
            <h3 className="text-xl font-bold mb-4 text-green-800">Ingredients</h3>
            <ul className="space-y-3">
              {ingredients.map((item, index) => (
                <li key={index} className="flex items-center text-gray-700">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;