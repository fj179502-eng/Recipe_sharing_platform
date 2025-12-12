require('dotenv').config();
const { sequelize } = require('./src/models');

async function testDatabase() {
  console.log('🔍 Testing Database Connection...\n');
  
  try {
    // Test connection
    await sequelize.authenticate();
    console.log('✅ Database connection successful');
    
    // Show tables
    const [tables] = await sequelize.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name;
    `);
    
    console.log('\n📊 Database Tables:');
    tables.forEach(table => {
      console.log(`   📋 ${table.table_name}`);
    });
    
    // Show table structures
    console.log('\n🔍 Table Structures:');
    for (const table of tables) {
      const [columns] = await sequelize.query(`
        SELECT column_name, data_type, is_nullable
        FROM information_schema.columns
        WHERE table_name = '${table.table_name}'
        ORDER BY ordinal_position;
      `);
      
      console.log(`\n   ${table.table_name.toUpperCase()}:`);
      columns.forEach(col => {
        console.log(`     - ${col.column_name} (${col.data_type}) ${col.is_nullable === 'YES' ? 'NULL' : 'NOT NULL'}`);
      });
    }
    
    console.log('\n🎉 Database is ready!');
    
  } catch (error) {
    console.error(' Database error:', error.message);
  } finally {
    await sequelize.close();
    process.exit(0);
  }
}

testDatabase();