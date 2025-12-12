const { sequelize } = require('./src/config/database');
const { User, Recipe, Like, Comment, Follow, MealPlan, ShoppingList } = require('./src/models');

async function syncDatabase() {
    try {
        console.log('🔄 Starting database synchronization...');

        // Test connection first
        await sequelize.authenticate();
        console.log('✅ Database connection established');

        // Sync all models with alter: true (this will add missing columns)
        await sequelize.sync({ alter: true });
        console.log('✅ Database schema synchronized successfully!');

        console.log('\n📊 All tables updated:');
        console.log('  - users (with badges column)');
        console.log('  - recipes');
        console.log('  - likes');
        console.log('  - comments');
        console.log('  - follows');
        console.log('  - meal_plans');
        console.log('  - shopping_lists');

        console.log('\n✅ You can now register and login without errors!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Database sync error:', error);
        process.exit(1);
    }
}

syncDatabase();
