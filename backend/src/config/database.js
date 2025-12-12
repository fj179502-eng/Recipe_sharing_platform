const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,      // recipe_db
  process.env.DB_USER,      // postgres
  process.env.DB_PASSWORD,  // yourpassword
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    logging: console.log, // Enable SQL logging to debug
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

// Test connection
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('PostgreSQL Connected Successfully to recipe_db');
    
    // Show all tables
    const [results] = await sequelize.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name;
    `);
    
    console.log('Database Tables:');
    results.forEach(table => {
      console.log(`   - ${table.table_name}`);
    });
    
    return true;
  } catch (error) {
    console.error(' Database Connection Error:', error.message);
    return false;
  }
};

module.exports = { sequelize, testConnection };