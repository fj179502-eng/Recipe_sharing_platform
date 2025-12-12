
try {
    console.log('Loading authRoutes...');
    require('./src/routes/authRoutes');
    console.log('authRoutes loaded successfully!');

    console.log('Loading app...');
    const app = require('express')();
    app.use('/api/auth', require('./src/routes/authRoutes'));
    console.log('App configured successfully!');
} catch (error) {
    console.error('VERIFICATION FAILED!');
    console.error(error);
    process.exit(1);
}
