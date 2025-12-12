const { sequelize } = require('../../config/database');
const { User, Recipe, Like, Comment, Follow, MealPlan, ShoppingList } = require('../../models');

const resetDatabase = async () => {
    try {
        console.log('🔄 resetting database...');

        // Force sync will drop all tables and recreate them
        await sequelize.sync({ force: true });

        console.log('✅ Database reset successfully! All data has been cleared.');
        console.log('🚀 You can now register a new user.');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error resetting database:', error);
        process.exit(1);
    }
};

resetDatabase();
