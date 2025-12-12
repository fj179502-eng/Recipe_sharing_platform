const { sequelize } = require('./src/config/database');

async function dropRecipeColumns() {
    try {
        console.log('🔄 Dropping problematic columns from recipes table...\n');

        await sequelize.query(`
      ALTER TABLE recipes 
      DROP COLUMN IF EXISTS cuisine,
      DROP COLUMN IF EXISTS diet,
      DROP COLUMN IF EXISTS meal_type,
      DROP COLUMN IF EXISTS nutrition;
    `);

        console.log('✅ Columns dropped successfully!');
        console.log('   - cuisine');
        console.log('   - diet');
        console.log('   - meal_type');
        console.log('   - nutrition');
        console.log('\n🎉 No more recipe creation errors!');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

dropRecipeColumns();
