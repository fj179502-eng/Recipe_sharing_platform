import React from 'react'
import { Link } from 'react-router-dom'

export default function RecipeCard({ recipe }) {
    const image = recipe.photos && recipe.photos.length > 0
        ? recipe.photos[0]
        : 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

    const currentUser = JSON.parse(localStorage.getItem('user'));
    const isOwner = currentUser && recipe.user && currentUser.id === recipe.user.id;

    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition flex flex-col h-full">
            <img src={image} alt={recipe.title} className="h-48 w-full object-cover" />

            <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold line-clamp-1">{recipe.title}</h3>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                        {recipe.difficulty || 'Medium'}
                    </span>
                </div>

                {recipe.user && (
                    <Link to={`/users/${recipe.user.id}`} className="text-sm text-green-600 hover:underline mb-2 block font-medium">
                        By {recipe.user.username}
                    </Link>
                )}

                <p className="text-gray-600 mb-4 text-sm line-clamp-2">
                    {recipe.description || 'No description available.'}
                </p>

                <div className="mt-auto">
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                        <span>⏱ {recipe.cooking_time} min</span>
                        <span>🍽 {recipe.servings} servings</span>
                    </div>

                    <div className="mt-auto flex gap-2">
                        <Link
                            to={`/recipes/${recipe.id}`}
                            className="flex-1 block text-center bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition font-medium"
                        >
                            View
                        </Link>
                        {isOwner && (
                            <Link
                                to={`/edit-recipe/${recipe.id}`}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition font-medium"
                            >
                                Edit
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}