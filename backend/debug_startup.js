
const fs = require('fs');
try {
    console.log('Loading authRoutes...');
    require('./src/routes/authRoutes');
    console.log('authRoutes loaded successfully');
} catch (error) {
    console.error('CRASH CAUGHT!');
    console.error(error);
    fs.writeFileSync('crash.log', error.stack || error.toString());
}
