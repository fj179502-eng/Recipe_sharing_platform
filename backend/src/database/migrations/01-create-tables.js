const { sequelize } = require('../../models');

const createTables = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log(' Tables created successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error creating tables:', error);
    process.exit(1);
  }
};

createTables();