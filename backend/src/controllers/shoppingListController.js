const { ShoppingList } = require('../models');

exports.getShoppingList = async (req, res) => {
    try {
        // Assuming one active list for now, or fetch all
        const lists = await ShoppingList.findAll({
            where: { user_id: req.userId },
            order: [['created_at', 'DESC']]
        });
        res.json(lists);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.createShoppingList = async (req, res) => {
    try {
        const { items } = req.body; // items: [{name: 'Milk', checked: false}, ...]

        const list = await ShoppingList.create({
            user_id: req.userId,
            items: items || []
        });

        res.status(201).json(list);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateShoppingList = async (req, res) => {
    try {
        const { id } = req.params;
        const { items } = req.body;

        const list = await ShoppingList.findByPk(id);
        if (!list) return res.status(404).json({ message: 'List not found' });
        if (list.user_id !== req.userId) return res.status(403).json({ message: 'Not authorized' });

        list.items = items;
        await list.save();

        res.json(list);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.deleteShoppingList = async (req, res) => {
    try {
        const { id } = req.params;
        const list = await ShoppingList.findByPk(id);
        if (!list) return res.status(404).json({ message: 'List not found' });
        if (list.user_id !== req.userId) return res.status(403).json({ message: 'Not authorized' });

        await list.destroy();
        res.json({ message: 'List deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};
