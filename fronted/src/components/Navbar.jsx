import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const isAuthenticated = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="bg-green-700 text-white shadow-lg">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold hover:text-green-200 transition">
          RecipeHub
        </Link>

        <div className="flex gap-6 items-center">
          <Link to="/" className="hover:text-green-200 transition">Home</Link>
          <Link to="/recipes" className="hover:text-green-200 transition">Recipes</Link>

          {isAuthenticated ? (
            <>
              <Link to="/create-recipe" className="hover:text-green-200 transition">Create Recipe</Link>
              <Link to="/profile" className="hover:text-green-200 transition">Profile</Link>
              <Link to="/favorites" className="hover:text-green-200 transition">Favorites</Link>
              <Link to="/meal-planner" className="hover:text-green-200 transition">Meal Planner</Link>
              <Link to="/shopping-list" className="hover:text-green-200 transition">Shopping List</Link>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-green-200 transition">Login</Link>
              <Link
                to="/register"
                className="bg-white text-green-700 hover:bg-green-100 px-4 py-2 rounded font-medium transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;