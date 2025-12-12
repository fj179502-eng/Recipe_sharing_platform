const { sequelize } = require('./src/config/database');

async function dropBadgesColumn() {
    try {
        console.log('🔄 Dropping badges column from users table...\n');

        await sequelize.query(`
      ALTER TABLE users DROP COLUMN IF EXISTS badges;
    `);

        console.log('✅ Badges column dropped successfully!');
        console.log('\n🎉 No more badges errors!');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

dropBadgesColumn();
