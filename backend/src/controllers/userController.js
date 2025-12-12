const { User, Recipe, Like, Follow } = require('../models');

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.userId, {
      attributes: { exclude: ['password'] },
      include: [
        {
          model: Recipe,
          as: 'recipes',
          attributes: ['id', 'title', 'description', 'created_at']
        },
        {
          model: User,
          as: 'followers',
          attributes: ['id', 'username', 'avatar']
        },
        {
          model: User,
          as: 'following',
          attributes: ['id', 'username', 'avatar']
        },
        {
          model: Like,
          as: 'likes',
          attributes: ['id']
        }
      ]
    });

    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    await user.update(req.body);

    // Return updated user without password
    const updatedUser = await User.findByPk(user.id, {
      attributes: { exclude: ['password'] }
    });
    res.json(updatedUser);
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getFavorites = async (req, res) => {
  try {
    const favorites = await Like.findAll({
      where: { user_id: req.userId },
      include: [{
        model: Recipe,
        as: 'recipe',
        include: [{
          model: User,
          as: 'user',
          attributes: ['id', 'username', 'avatar']
        }]
      }]
    });
    res.json(favorites.map(f => f.recipe));
  } catch (error) {
    console.error('Get favorites error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password', 'email'] },
      include: [
        {
          model: Recipe,
          as: 'recipes',
          attributes: ['id', 'title', 'description', 'photos', 'created_at']
        },
        {
          model: User,
          as: 'followers',
          attributes: ['id', 'username', 'avatar']
        },
        {
          model: User,
          as: 'following',
          attributes: ['id', 'username', 'avatar']
        },
        {
          model: Like,
          as: 'likes',
          attributes: ['id', 'recipe_id']
        }
      ]
    });

    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.followUser = async (req, res) => {
  try {
    const userToFollow = await User.findByPk(req.params.id);
    if (!userToFollow) return res.status(404).json({ error: 'User not found' });

    if (userToFollow.id === req.userId) {
      return res.status(400).json({ error: 'Cannot follow yourself' });
    }

    const existingFollow = await Follow.findOne({
      where: {
        follower_id: req.userId,
        following_id: userToFollow.id
      }
    });

    if (existingFollow) {
      await existingFollow.destroy();
      return res.json({ following: false, message: 'Unfollowed user' });
    } else {
      await Follow.create({
        follower_id: req.userId,
        following_id: userToFollow.id
      });
      return res.json({ following: true, message: 'Following user' });
    }
  } catch (error) {
    console.error('Follow error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};
