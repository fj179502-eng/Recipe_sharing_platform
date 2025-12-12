import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

const CreateRecipe = () => {
    const { id } = useParams(); // Get ID from URL
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        cooking_time: '',
        servings: '',
        difficulty: 'Medium',
        cuisine: '',
        diet: 'None',
        meal_type: 'Dinner'
    });

    const [nutrition, setNutrition] = useState({
        calories: '',
        protein: '',
        carbs: '',
        fat: ''
    });

    const [ingredients, setIngredients] = useState(['']);
    const [steps, setSteps] = useState(['']);
    const [photo, setPhoto] = useState(null);
    const [preview, setPreview] = useState(null);

    // Fetch Recipe for Edit Mode
    useEffect(() => {
        if (isEditMode) {
            const fetchRecipe = async () => {
                try {
                    const res = await api.get(`/recipes/${id}`);
                    const r = res.data;

                    // Safe parsing for JSONB fields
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

                    setFormData({
                        title: r.title,
                        description: r.description,
                        cooking_time: r.cooking_time,
                        servings: r.servings,
                        difficulty: r.difficulty,
                        cuisine: r.cuisine || '',
                        diet: r.diet || 'None',
                        meal_type: r.meal_type || 'Dinner'
                    });
                    setNutrition(r.nutrition || { calories: '', protein: '', carbs: '', fat: '' });

                    const parsedIngredients = safeParse(r.ingredients);
                    const parsedSteps = safeParse(r.steps);

                    setIngredients(parsedIngredients.length > 0 ? parsedIngredients : ['']);
                    setSteps(parsedSteps.length > 0 ? parsedSteps : ['']);
                    if (r.photos && r.photos.length > 0) setPreview(r.photos[0]);
                } catch (err) {
                    setError('Failed to load recipe data');
                }
            };
            fetchRecipe();
        }
    }, [id, isEditMode]);

    // Handle basic field changes
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleNutritionChange = (e) => {
        setNutrition({ ...nutrition, [e.target.name]: e.target.value });
    };

    // Handle file change
    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        setPhoto(file);
        if (file) setPreview(URL.createObjectURL(file));
    };

    // Dynamic Ingredients Inputs
    const handleIngredientChange = (index, value) => {
        const newIngredients = [...ingredients];
        newIngredients[index] = value;
        setIngredients(newIngredients);
    };

    const addIngredient = () => setIngredients([...ingredients, '']);
    const removeIngredient = (index) => {
        const newIngredients = ingredients.filter((_, i) => i !== index);
        setIngredients(newIngredients);
    };

    // Dynamic Steps Inputs
    const handleStepChange = (index, value) => {
        const newSteps = [...steps];
        newSteps[index] = value;
        setSteps(newSteps);
    };

    const addStep = () => setSteps([...steps, '']);
    const removeStep = (index) => {
        const newSteps = steps.filter((_, i) => i !== index);
        setSteps(newSteps);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // Validate inputs
            const validIngredients = ingredients.filter(i => i.trim() !== '');
            const validSteps = steps.filter(s => s.trim() !== '');

            if (validIngredients.length === 0 || validSteps.length === 0) {
                throw new Error('Please add at least one ingredient and one step');
            }

            const data = new FormData();
            data.append('title', formData.title);
            data.append('description', formData.description);
            data.append('cooking_time', formData.cooking_time);
            data.append('servings', formData.servings);
            data.append('difficulty', formData.difficulty);
            data.append('cuisine', formData.cuisine);
            data.append('diet', formData.diet);
            data.append('meal_type', formData.meal_type);

            data.append('ingredients', JSON.stringify(validIngredients));
            data.append('steps', JSON.stringify(validSteps));
            data.append('nutrition', JSON.stringify(nutrition));

            if (photo) {
                data.append('photo', photo);
            }

            if (isEditMode) {
                await api.put(`/recipes/${id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                await api.post('/recipes', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }

            navigate(isEditMode ? `/recipes/${id}` : '/recipes');
        } catch (err) {
            setError(err.response?.data?.error || err.message || 'Failed to save recipe');
            setLoading(false);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-lg my-10">
            <h2 className="text-3xl font-bold text-green-800 mb-6 text-center">{isEditMode ? 'Edit Recipe' : 'Create New Recipe'}</h2>

            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Title */}
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Recipe Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
                        required
                        placeholder="e.g. Grandma's Apple Pie"
                    />
                </div>

                {/* Description */}
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
                        rows="3"
                        placeholder="A short description of your dish..."
                    />
                </div>

                {/* Metadata Grid 1 */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Cooking Time (mins)</label>
                        <input
                            type="number"
                            name="cooking_time"
                            value={formData.cooking_time}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
                            required
                            min="1"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Servings</label>
                        <input
                            type="number"
                            name="servings"
                            value={formData.servings}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
                            required
                            min="1"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Difficulty</label>
                        <select
                            name="difficulty"
                            value={formData.difficulty}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
                        >
                            <option>Easy</option>
                            <option>Medium</option>
                            <option>Hard</option>
                        </select>
                    </div>
                </div>

                {/* Metadata Grid 2 */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Cuisine</label>
                        <input
                            type="text"
                            name="cuisine"
                            value={formData.cuisine}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
                            placeholder="e.g. Italian"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Diet</label>
                        <select
                            name="diet"
                            value={formData.diet}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
                        >
                            <option>None</option>
                            <option>Vegetarian</option>
                            <option>Vegan</option>
                            <option>Gluten-Free</option>
                            <option>Keto</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Meal Type</label>
                        <select
                            name="meal_type"
                            value={formData.meal_type}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
                        >
                            <option>Breakfast</option>
                            <option>Lunch</option>
                            <option>Dinner</option>
                            <option>Snack</option>
                            <option>Dessert</option>
                        </select>
                    </div>
                </div>

                {/* Nutrition */}
                <div>
                    <label className="block text-gray-700 font-medium mb-2">Nutrition (Per Serving)</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <input type="number" name="calories" placeholder="Calories" value={nutrition.calories} onChange={handleNutritionChange} className="px-3 py-2 border rounded" />
                        <input type="number" name="protein" placeholder="Protein (g)" value={nutrition.protein} onChange={handleNutritionChange} className="px-3 py-2 border rounded" />
                        <input type="number" name="carbs" placeholder="Carbs (g)" value={nutrition.carbs} onChange={handleNutritionChange} className="px-3 py-2 border rounded" />
                        <input type="number" name="fat" placeholder="Fat (g)" value={nutrition.fat} onChange={handleNutritionChange} className="px-3 py-2 border rounded" />
                    </div>
                </div>

                {/* Ingredients */}
                <div>
                    <label className="block text-gray-700 font-medium mb-2">Ingredients</label>
                    {ingredients.map((ingredient, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                            <input
                                type="text"
                                value={ingredient}
                                onChange={(e) => handleIngredientChange(index, e.target.value)}
                                className="flex-1 px-4 py-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
                                placeholder={`Ingredient ${index + 1}`}
                                required
                            />
                            {ingredients.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => removeIngredient(index)}
                                    className="px-3 py-2 text-red-600 hover:bg-red-50 rounded"
                                >
                                    ✕
                                </button>
                            )}
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={addIngredient}
                        className="text-green-600 hover:text-green-800 font-medium text-sm"
                    >
                        + Add Ingredient
                    </button>
                </div>

                {/* Steps */}
                <div>
                    <label className="block text-gray-700 font-medium mb-2">Instructions</label>
                    {steps.map((step, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                            <span className="py-2 text-gray-500 w-6">{index + 1}.</span>
                            <textarea
                                value={step}
                                onChange={(e) => handleStepChange(index, e.target.value)}
                                className="flex-1 px-4 py-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
                                placeholder={`Step ${index + 1}`}
                                rows="2"
                                required
                            />
                            {steps.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => removeStep(index)}
                                    className="px-3 py-2 text-red-600 hover:bg-red-50 rounded"
                                >
                                    ✕
                                </button>
                            )}
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={addStep}
                        className="text-green-600 hover:text-green-800 font-medium text-sm"
                    >
                        + Add Step
                    </button>
                </div>

                {/* Photo */}
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Recipe Photo</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
                    />
                    {preview && (
                        <div className="mt-2">
                            <img src={preview} alt="Preview" className="h-32 w-full object-cover rounded" />
                        </div>
                    )}
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-3 rounded text-white font-bold text-lg transition
            ${loading ? 'bg-green-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}
                >
                    {loading ? 'Saving...' : (isEditMode ? 'Update Recipe' : 'Publish Recipe')}
                </button>
            </form>
        </div>
    );
};

export default CreateRecipe;
