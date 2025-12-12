const { User, Recipe, Like, Follow } = require('./src/models');

async function addTestData() {
    try {
        console.log('🔄 Adding test data for Saved and Followers...\n');

        // Get user ID 1 (Faisal)
        const user1 = await User.findByPk(1);
        if (!user1) {
            console.log('❌ User ID 1 not found. Please register first.');
            return;
        }

        // Get the pizza recipe
        const pizzaRecipe = await Recipe.findOne({ where: { user_id: 1 } });
        if (!pizzaRecipe) {
            console.log('❌ No recipe found for user 1');
            return;
        }

        console.log('✅ Found user:', user1.username);
        console.log('✅ Found recipe:', pizzaRecipe.title);

        // Add a "Like" (Saved recipe) for user 1
        const existingLike = await Like.findOne({
            where: { user_id: 1, recipe_id: pizzaRecipe.id }
        });

        if (!existingLike) {
            await Like.create({
                user_id: 1,
                recipe_id: pizzaRecipe.id
            });
            console.log('\n✅ Added 1 Saved recipe (liked own recipe)');
        } else {
            console.log('\n✅ Like already exists');
        }

        // Create a second test user if doesn't exist
        let user2 = await User.findOne({ where: { email: 'testuser@example.com' } });

        if (!user2) {
            user2 = await User.create({
                username: 'TestUser',
                email: 'testuser@example.com',
                password: 'password123',
                bio: 'Test user for following'
            });
            console.log('✅ Created test user 2:', user2.username);
        } else {
            console.log('✅ Test user 2 already exists:', user2.username);
        }

        // Make user 2 follow user 1 (so user 1 gets a follower)
        const existingFollow = await Follow.findOne({
            where: { follower_id: user2.id, following_id: user1.id }
        });

        if (!existingFollow) {
            await Follow.create({
                follower_id: user2.id,
                following_id: user1.id
            });
            console.log('✅ User 2 now follows User 1 (User 1 has 1 follower)');
        } else {
            console.log('✅ Follow relationship already exists');
        }

        // Make user 1 follow user 2 (so user 1 has 1 following)
        const existingFollow2 = await Follow.findOne({
            where: { follower_id: user1.id, following_id: user2.id }
        });

        if (!existingFollow2) {
            await Follow.create({
                follower_id: user1.id,
                following_id: user2.id
            });
            console.log('✅ User 1 now follows User 2 (User 1 has 1 following)');
        } else {
            console.log('✅ Follow relationship already exists');
        }

        console.log('\n🎉 Test data added successfully!');
        console.log('\nExpected stats for User 1:');
        console.log('  - Recipes: 1');
        console.log('  - Saved: 1');
        console.log('  - Followers: 1');
        console.log('  - Following: 1');
        console.log('\nRefresh your profile page to see the updated stats!');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

addTestData();
