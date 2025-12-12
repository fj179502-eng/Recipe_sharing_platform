const { Recipe, User, Like, Comment } = require('../models');
const { Op } = require('sequelize');

exports.createRecipe = async (req, res) => {
  try {
    const {
      title, description, cooking_time, servings, difficulty,
      cuisine, diet, meal_type, ingredients, steps, nutrition
    } = req.body;

    // Handle File Upload
    let photos = [];
    if (req.file) {
      const photoUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
      photos = [photoUrl];
    } else if (req.body.photo) {
      // Fallback if URL string passed directly (rare for create, but good for consistency)
      photos = [req.body.photo];
    }

    // Parse JSON fields safely
    const safeParse = (val) => {
      try { return typeof val === 'string' ? JSON.parse(val) : val; }
      catch (e) { return []; }
    };
    const safeParseObj = (val) => {
      try { return typeof val === 'string' ? JSON.parse(val) : val; }
      catch (e) { return {}; }
    };

    const parsedIngredients = safeParse(ingredients);
    const parsedSteps = safeParse(steps);
    const parsedNutrition = safeParseObj(nutrition);

    const recipe = await Recipe.create({
      title,
      description,
      cooking_time: parseInt(cooking_time),
      servings: parseInt(servings),
      difficulty,
      cuisine,
      diet,
      meal_type,
      ingredients: parsedIngredients,
      steps: parsedSteps,
      nutrition: parsedNutrition,
      photos,
      user_id: req.user.id // set from auth middleware
    });

    res.status(201).json(recipe);
  } catch (err) {
    console.error('Create Recipe Error:', err);
    res.status(400).json({ message: 'Error creating recipe', error: err.message });
  }
};

exports.getRecipes = async (req, res) => {
  try {
    const { search, cuisine, diet, meal_type, difficulty, sort } = req.query;

    const whereClause = {};

    if (search) {
      whereClause[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        // Simple JSON search isn't always efficient in Postgres without specific operators, 
        // but for now let's stick to Title search or description
        { description: { [Op.iLike]: `%${search}%` } }
      ];
    }

    if (cuisine) whereClause.cuisine = cuisine;
    if (diet) whereClause.diet = diet;
    if (meal_type) whereClause.meal_type = meal_type;
    if (difficulty) whereClause.difficulty = difficulty;

    let order = [['created_at', 'DESC']]; // Default
    if (sort === 'rating') {
      // This is complex without a virtual field, so for now let's sort by popularity (likes)
      // or we need a literal query. Sticking to creation date for MVP or simple fields.
    } else if (sort === 'oldest') {
      order = [['created_at', 'ASC']];
    } else if (sort === 'cooking_time') {
      order = [['cooking_time', 'ASC']];
    }

    const recipes = await Recipe.findAll({
      where: whereClause,
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'username', 'avatar']
        },
        { model: Like, as: 'likes' },
        { model: Comment, as: 'comments' }
      ],
      order: order
    });

    res.json(recipes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching recipes' });
  }
};

exports.getRecipeById = async (req, res) => {
  try {
    const { id } = req.params;
    const recipe = await Recipe.findByPk(id, {
      include: [
        { model: User, as: 'user', attributes: ['id', 'username', 'avatar', 'bio'] },
        { model: Like, as: 'likes' },
        {
          model: Comment,
          as: 'comments',
          include: [{ model: User, as: 'user', attributes: ['id', 'username', 'avatar'] }]
        }
      ]
    });

    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    res.json(recipe);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching recipe' });
  }
};

exports.updateRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, cooking_time, servings, difficulty, ingredients, steps, cuisine, diet, meal_type, nutrition } = req.body;

    const recipe = await Recipe.findByPk(id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    if (recipe.user_id !== req.user.id) return res.status(403).json({ message: 'Not authorized' });

    // Handle updates (potentially parsing JSON again if sent as multipart)
    // For simplicity assuming clean JSON for updates or similar parsing logic as create

    await recipe.update({
      title, description,
      cooking_time: cooking_time ? parseInt(cooking_time) : undefined,
      servings: servings ? parseInt(servings) : undefined,
      difficulty, ingredients, steps,
      cuisine, diet, meal_type, nutrition
    });

    res.json(recipe);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error updating recipe' });
  }
};

exports.deleteRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    const recipe = await Recipe.findByPk(id);

    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    if (recipe.user_id !== req.user.id) return res.status(403).json({ message: 'Not authorized' });

    await recipe.destroy();
    res.json({ message: 'Recipe deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error deleting recipe' });
  }
};

exports.toggleLike = async (req, res) => {
  try {
    const { id } = req.params;
    const recipe = await Recipe.findByPk(id);
    if (!recipe) return res.status(404).json({ error: 'Recipe not found' });

    const existingLike = await Like.findOne({
      where: {
        user_id: req.userId,
        recipe_id: recipe.id
      }
    });

    if (existingLike) {
      await existingLike.destroy();
      return res.json({ liked: false, message: 'Recipe unliked' });
    } else {
      await Like.create({
        user_id: req.userId,
        recipe_id: recipe.id
      });
      return res.json({ liked: true, message: 'Recipe liked' });
    }
  } catch (err) {
    console.error('Toggle like error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};
