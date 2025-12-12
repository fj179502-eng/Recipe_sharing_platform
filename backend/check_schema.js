const { sequelize } = require('./src/config/database');

async function checkDatabaseSchema() {
    try {
        console.log('🔍 Checking database schema...\n');

        // Query to check if badges column exists
        const [results] = await sequelize.query(`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = 'users' 
      ORDER BY ordinal_position;
    `);

        console.log('✅ Users table columns:');
        results.forEach(col => {
            console.log(`  - ${col.column_name} (${col.data_type})`);
        });

        const hasBadges = results.some(col => col.column_name === 'badges');

        if (hasBadges) {
            console.log('\n✅ badges column EXISTS in the database');
        } else {
            console.log('\n❌ badges column DOES NOT EXIST in the database');
            console.log('   Run: node sync_database.js to fix this');
        }

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

checkDatabaseSchema();
