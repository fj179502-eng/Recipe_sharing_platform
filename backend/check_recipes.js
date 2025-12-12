const { Recipe, User } = require('./src/models');

async function checkUserRecipes() {
    try {
        console.log('🔍 Checking recipes for user ID 1 (Faisal)...\n');

        const recipes = await Recipe.findAll({
            where: { user_id: 1 },
            include: [{
                model: User,
                as: 'user',
                attributes: ['id', 'username']
            }]
        });

        if (recipes.length === 0) {
            console.log('❌ No recipes found for user ID 1');
            return;
        }

        console.log(`✅ Found ${recipes.length} recipe(s):\n`);

        recipes.forEach((recipe, index) => {
            console.log(`Recipe ${index + 1}:`);
            console.log(`  ID: ${recipe.id}`);
            console.log(`  Title: ${recipe.title}`);
            console.log(`  Description: ${recipe.description}`);
            console.log(`  Photos: ${JSON.stringify(recipe.photos)}`);
            console.log(`  Created by: ${recipe.user.username}`);
            console.log('---');
        });

        console.log('\n📝 If the photos are wrong, we can update them.');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

checkUserRecipes();
