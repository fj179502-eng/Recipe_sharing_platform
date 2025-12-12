// src/controllers/interactionController.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.toggleLike = async (req, res) => {
  try {
    const userId = req.user.id;
    const recipeId = parseInt(req.params.recipeId);

    // Check existing like
    const existing = await prisma.like.findUnique({
      where: { userId_recipeId: { userId, recipeId } } // uses composite unique
    }).catch(() => null);

    if (existing) {
      // unlike
      await prisma.like.delete({ where: { id: existing.id } });
      return res.json({ message: 'Unliked' });
    } else {
      // like
      await prisma.like.create({
        data: { userId, recipeId }
      });
      return res.json({ message: 'Liked' });
    }
  } catch (err) {
    // handle unique constraint race condition gracefully
    if (err.code === 'P2002') { // unique constraint failed
      return res.json({ message: 'Already liked' });
    }
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.addComment = async (req, res) => {
  try {
    const userId = req.user.id;
    const recipeId = parseInt(req.params.recipeId);
    const { text } = req.body;

    if (!text || text.trim() === '') return res.status(400).json({ message: 'Comment text required' });

    const comment = await prisma.comment.create({
      data: { text, userId, recipeId },
      include: { user: true }
    });

    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const userId = req.user.id;
    const commentId = parseInt(req.params.commentId);

    const comment = await prisma.comment.findUnique({ where: { id: commentId } });
    if (!comment) return res.status(404).json({ message: 'Comment not found' });

    // Allow deletion if owner of comment OR owner of recipe
    const recipe = await prisma.recipe.findUnique({ where: { id: comment.recipeId } });

    if (comment.userId !== userId && recipe.userId !== userId) {
      return res.status(403).json({ message: 'Not allowed to delete this comment' });
    }

    await prisma.comment.delete({ where: { id: commentId } });
    res.json({ message: 'Comment deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
