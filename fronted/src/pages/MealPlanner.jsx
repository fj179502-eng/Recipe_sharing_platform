import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const MealPlanner = () => {
    const [weekStart, setWeekStart] = useState(new Date().toISOString().split('T')[0]);
    const [plan, setPlan] = useState({});
    const [loading, setLoading] = useState(true);
    const [recipes, setRecipes] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentSlot, setCurrentSlot] = useState({ day: '', meal: '' });
    const [customMeal, setCustomMeal] = useState('');

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const meals = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch Plan
                const planRes = await api.get('/meal-plans', { params: { start_date: weekStart } });
                setPlan(planRes.data.plan || {});

                // Fetch Recipes for selection
                const recipesRes = await api.get('/recipes');
                // Check if response is array or object based on previous changes
                // recipesRes.data is expected to be an array now
                setRecipes(Array.isArray(recipesRes.data) ? recipesRes.data : recipesRes.data.recipes || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [weekStart]);

    const handleAddClick = (day, meal) => {
        setCurrentSlot({ day, meal });
        setIsModalOpen(true);
    };

    const handleSelectRecipe = (recipe) => {
        const updatedPlan = { ...plan };
        if (!updatedPlan[currentSlot.day]) updatedPlan[currentSlot.day] = {};

        // Store basic recipe info
        updatedPlan[currentSlot.day][currentSlot.meal] = {
            id: recipe.id,
            title: recipe.title
        };

        setPlan(updatedPlan);
        setIsModalOpen(false);
        savePlan(updatedPlan);
    };

    const handleAddCustomMeal = () => {
        if (!customMeal.trim()) return;

        const updatedPlan = { ...plan };
        if (!updatedPlan[currentSlot.day]) updatedPlan[currentSlot.day] = {};

        updatedPlan[currentSlot.day][currentSlot.meal] = {
            id: Date.now(), // Generate a temp ID for key
            title: customMeal,
            isCustom: true
        };

        setPlan(updatedPlan);
        setCustomMeal('');
        setIsModalOpen(false);
        savePlan(updatedPlan);
    };

    const handleRemoveRecipe = (day, meal) => {
        const updatedPlan = { ...plan };
        if (updatedPlan[day]) {
            delete updatedPlan[day][meal];
            setPlan(updatedPlan);
            savePlan(updatedPlan);
        }
    };

    const savePlan = async (updatedPlan) => {
        try {
            await api.post('/meal-plans', {
                start_date: weekStart,
                plan: updatedPlan
            });
        } catch (err) {
            console.error('Failed to save plan', err);
        }
    };

    if (loading) return <div className="text-center mt-10">Loading...</div>;

    return (
        <div className="container mx-auto px-4 py-8 relative">
            <h1 className="text-3xl font-bold text-green-800 mb-6 text-center">Weekly Meal Planner</h1>

            <div className="flex justify-center mb-8 gap-4 items-center">
                <label className="font-bold text-gray-700">Week of:</label>
                <input
                    type="date"
                    value={weekStart}
                    onChange={(e) => setWeekStart(e.target.value)}
                    className="border rounded px-3 py-1 text-gray-700 shadow-sm focus:ring-green-500"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                {days.map(day => (
                    <div key={day} className="bg-white p-3 rounded-lg shadow-md border border-gray-100">
                        <h3 className="font-bold text-center mb-3 text-green-700 border-b pb-2">{day}</h3>
                        {meals.map(meal => {
                            const selectedRecipe = plan[day]?.[meal];
                            return (
                                <div key={meal} className="mb-3">
                                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">{meal}</span>

                                    {selectedRecipe ? (
                                        <div className="mt-1 p-2 bg-green-50 rounded border border-green-200 text-sm relative group">
                                            <div className="font-medium text-green-800 truncate">{selectedRecipe.title}</div>
                                            <button
                                                onClick={() => handleRemoveRecipe(day, meal)}
                                                className="absolute top-0 right-0 p-1 text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition font-bold"
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => handleAddClick(day, meal)}
                                            className="w-full mt-1 p-2 border-2 border-dashed border-gray-200 rounded text-sm text-gray-400 hover:border-green-300 hover:text-green-500 transition text-left"
                                        >
                                            + Add
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>

            {/* Recipe Selection Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[80vh] flex flex-col">
                        <div className="p-6 border-b flex justify-between items-center bg-green-50 rounded-t-xl">
                            <h2 className="text-xl font-bold text-green-900">
                                Select for {currentSlot.day} - {currentSlot.meal}
                            </h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-gray-800 text-2xl font-bold">
                                &times;
                            </button>
                        </div>

                        <div className="p-4 border-b bg-gray-50">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Add Custom Item</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="e.g., Grilled Cheese..."
                                    value={customMeal}
                                    onChange={(e) => setCustomMeal(e.target.value)}
                                    className="flex-1 border rounded px-3 py-2 text-gray-700 focus:ring-green-500 focus:border-green-500"
                                    onKeyPress={(e) => e.key === 'Enter' && handleAddCustomMeal()}
                                />
                                <button
                                    onClick={handleAddCustomMeal}
                                    disabled={!customMeal.trim()}
                                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50 transition font-medium"
                                >
                                    Add
                                </button>
                            </div>
                        </div>

                        <div className="overflow-y-auto p-4 flex-1">
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-3">Or Select Recipe</h3>
                            {recipes.length === 0 ? (
                                <div className="text-center py-4">
                                    <p className="text-gray-500 mb-2">No recipes found.</p>
                                    <a href="/create-recipe" className="text-green-600 hover:underline text-sm">Create your first recipe!</a>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    {recipes.map(recipe => (
                                        <button
                                            key={recipe.id}
                                            onClick={() => handleSelectRecipe(recipe)}
                                            className="w-full text-left p-3 hover:bg-green-50 rounded border border-transparent hover:border-green-200 transition flex items-center gap-3 group"
                                        >
                                            {recipe.photos && recipe.photos[0] ? (
                                                <img src={recipe.photos[0]} alt="" className="w-12 h-12 rounded object-cover shadow-sm" />
                                            ) : (
                                                <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">No Img</div>
                                            )}
                                            <span className="font-medium text-gray-700 group-hover:text-green-800">{recipe.title}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MealPlanner;
