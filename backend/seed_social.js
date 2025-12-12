const { sequelize, User, Follow } = require('./src/models');
const bcrypt = require('bcryptjs');

async function seed() {
    try {
        await sequelize.authenticate();
        console.log('Database connected.');

        // 1. Create Dummy Users
        const usersData = [
            { username: 'ChefGordon', email: 'gordon@test.com', password: 'password123', avatar: 'https://cdn-icons-png.flaticon.com/512/2922/2922510.png', bio: 'Master Chef in the making.' },
            { username: 'BakerAnna', email: 'anna@test.com', password: 'password123', avatar: 'https://cdn-icons-png.flaticon.com/512/2922/2922561.png', bio: 'I love baking cakes!' },
            { username: 'SpicyMike', email: 'mike@test.com', password: 'password123', avatar: 'https://cdn-icons-png.flaticon.com/512/2922/2922506.png', bio: 'Heat seeker.' },
        ];

        const users = [];
        for (const u of usersData) {
            const existing = await User.findOne({ where: { email: u.email } });
            if (!existing) {
                // Hash password manually if hooks need it, but model has hooks.
                // Direct create should trigger hooks if using Model.create
                users.push(await User.create(u));
                console.log(`Created user: ${u.username}`);
            } else {
                users.push(existing);
                console.log(`User exists: ${u.username}`);
            }
        }

        // Also get the likely main user (ID 1 or 2 from previous tests)
        const allUsers = await User.findAll();
        console.log(`Total users: ${allUsers.length}`);

        // 2. Create Follows
        // Make everyone follow everyone else (circular)
        for (let i = 0; i < allUsers.length; i++) {
            for (let j = 0; j < allUsers.length; j++) {
                if (i === j) continue; // Don't follow self

                const follower = allUsers[i];
                const following = allUsers[j];

                // 50% chance to follow
                if (Math.random() > 0.3) {
                    const exists = await Follow.findOne({
                        where: { follower_id: follower.id, following_id: following.id }
                    });

                    if (!exists) {
                        await Follow.create({ follower_id: follower.id, following_id: following.id });
                        console.log(`${follower.username} followed ${following.username}`);
                    }
                }
            }
        }

        console.log('Seeding complete!');
        process.exit(0);
    } catch (err) {
        console.error('Seeding error:', err);
        process.exit(1);
    }
}

seed();
