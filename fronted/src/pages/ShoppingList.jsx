import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const ShoppingList = () => {
    const [items, setItems] = useState([]);
    const [newItem, setNewItem] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchList = async () => {
            try {
                const res = await api.get('/shopping-lists');
                if (res.data && res.data.length > 0) {
                    setItems(res.data[0].items || []);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchList();
    }, []);

    const addItem = () => {
        if (!newItem.trim()) return;
        const updatedItems = [...items, { name: newItem, checked: false }];
        setItems(updatedItems);
        setNewItem('');
        saveList(updatedItems);
    };

    const toggleItem = (index) => {
        const updatedItems = [...items];
        updatedItems[index].checked = !updatedItems[index].checked;
        setItems(updatedItems);
        saveList(updatedItems);
    };

    const removeItem = (index) => {
        const updatedItems = items.filter((_, i) => i !== index);
        setItems(updatedItems);
        saveList(updatedItems);
    };

    const saveList = async (updatedItems) => {
        try {

            await api.post('/shopping-lists', { items: updatedItems });
        } catch (err) {
            console.error('Failed to save list');
        }
    };

    if (loading) return <div className="text-center mt-10">Loading...</div>;

    return (
        <div className="max-w-xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-green-800 mb-6 text-center">Shopping List</h1>

            <div className="flex gap-2 mb-6">
                <input
                    type="text"
                    value={newItem}
                    onChange={(e) => setNewItem(e.target.value)}
                    placeholder="Add item (e.g. Milk)"
                    className="flex-1 px-4 py-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
                    onKeyPress={(e) => e.key === 'Enter' && addItem()}
                />
                <button
                    onClick={addItem}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                    Add
                </button>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                {items.length === 0 ? (
                    <div className="p-6 text-center text-gray-500">Your list is empty.</div>
                ) : (
                    <ul className="divide-y">
                        {items.map((item, index) => (
                            <li key={index} className={`flex items-center justify-between p-4 ${item.checked ? 'bg-gray-50' : ''}`}>
                                <div className="flex items-center gap-3">
                                    <input
                                        type="checkbox"
                                        checked={item.checked}
                                        onChange={() => toggleItem(index)}
                                        className="h-5 w-5 text-green-600 rounded focus:ring-green-500"
                                    />
                                    <span className={`${item.checked ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                                        {item.name}
                                    </span>
                                </div>
                                <button
                                    onClick={() => removeItem(index)}
                                    className="text-red-500 hover:text-red-700"
                                >
                                    ✕
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default ShoppingList;
