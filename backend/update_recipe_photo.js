const { Recipe } = require('./src/models');

async function updateRecipePhoto() {
    try {
        console.log('🔄 Updating pizza recipe photo...\n');

        // Find the pizza recipe
        const recipe = await Recipe.findByPk(1);

        if (!recipe) {
            console.log('❌ Recipe ID 1 not found');
            return;
        }

        console.log('📝 Current recipe:', recipe.title);
        console.log('📝 Current photos:', recipe.photos);

        // Update with a beautiful pizza image from Unsplash
        const newPizzaPhoto = 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&h=600&fit=crop';

        recipe.photos = [newPizzaPhoto];
        await recipe.save();

        console.log('\n✅ Recipe photo updated successfully!');
        console.log('📝 New photo:', recipe.photos);
        console.log('\n🎉 Refresh your browser to see the pizza image in the recipe!');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

updateRecipePhoto();
