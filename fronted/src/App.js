import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './Home';
import Recipes from './pages/Recipes';
import RecipeDetails from './pages/RecipeDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import CreateRecipe from './pages/CreateRecipe';
import MealPlanner from './pages/MealPlanner';
import ShoppingList from './pages/ShoppingList';

import Profile from './pages/Profile';
import UserProfile from './pages/UserProfile';
import Favorites from './pages/Favorites';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <div style={styles.appContainer}>
      <Navbar />

      <main style={styles.mainContainer}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/recipes/:id" element={<RecipeDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<Profile />} />
            <Route path="/create-recipe" element={<CreateRecipe />} />
            <Route path="/edit-recipe/:id" element={<CreateRecipe />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/meal-planner" element={<MealPlanner />} />
            <Route path="/meal-planner" element={<MealPlanner />} />
            <Route path="/shopping-list" element={<ShoppingList />} />
            <Route path="/users/:id" element={<UserProfile />} />
          </Route>
        </Routes>
      </main>

      <footer style={styles.footer}>
        <p>© 2025 RecipeHub. All rights reserved.</p>
      </footer>
    </div>
  );
}

// Inline styles as backup
const styles = {
  appContainer: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f0fdf4 0%, #f8fafc 100%)',
  },
  mainContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 1rem',
  },
  footer: {
    backgroundColor: '#047857',
    color: 'white',
    padding: '1rem',
    textAlign: 'center',
    marginTop: '3rem'
  }
};