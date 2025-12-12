// src/controllers/followController.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.toggleFollow = async (req, res) => {
  try {
    const followerId = req.user.id;
    const followingId = parseInt(req.params.userId);
    if (followerId === followingId) return res.status(400).json({ message: "You can't follow yourself" });

    const existing = await prisma.follower.findUnique({
      where: { followerId_followingId: { followerId, followingId } }
    }).catch(() => null);

    if (existing) {
      await prisma.follower.delete({ where: { id: existing.id } });
      return res.json({ message: 'Unfollowed' });
    } else {
      await prisma.follower.create({ data: { followerId, followingId } });
      return res.json({ message: 'Followed' });
    }
  } catch (err) {
    if (err.code === 'P2002') return res.json({ message: 'Already following' });
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getFollowers = async (req, res) => {
  try {
    const userId = parseInt(req.params.userId);
    const followers = await prisma.follower.findMany({
      where: { followingId: userId },
      include: { follower: { select: { id: true, username: true, email: true } } }
    });
    res.json(followers.map(f => f.follower));
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getFollowing = async (req, res) => {
  try {
    const userId = parseInt(req.params.userId);
    const following = await prisma.follower.findMany({
      where: { followerId: userId },
      include: { following: { select: { id: true, username: true, email: true } } }
    });
    res.json(following.map(f => f.following));
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
