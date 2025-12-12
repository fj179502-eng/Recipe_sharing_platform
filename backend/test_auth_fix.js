const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testRegistration() {
    try {
        console.log('\n🧪 Testing Registration...');
        const testUser = {
            username: 'testuser_' + Date.now(),
            email: `test${Date.now()}@example.com`,
            password: 'password123',
            bio: 'Test user bio'
        };

        const response = await axios.post(`${API_URL}/auth/register`, testUser);
        console.log('✅ Registration successful!');
        console.log('User:', response.data.user);
        console.log('Token received:', response.data.token ? 'Yes' : 'No');
        return response.data;
    } catch (error) {
        console.error('❌ Registration failed:', error.response?.data || error.message);
        throw error;
    }
}

async function testLogin(email, password) {
    try {
        console.log('\n🧪 Testing Login...');
        const response = await axios.post(`${API_URL}/auth/login`, {
            email,
            password
        });
        console.log('✅ Login successful!');
        console.log('User:', response.data.user);
        console.log('Token received:', response.data.token ? 'Yes' : 'No');
        return response.data;
    } catch (error) {
        console.error('❌ Login failed:', error.response?.data || error.message);
        throw error;
    }
}

async function runTests() {
    try {
        // Test 1: Registration
        const registrationData = await testRegistration();

        // Test 2: Login with the same credentials
        await testLogin(registrationData.user.email, 'password123');

        console.log('\n✅ All tests passed! Registration and Login are working correctly.');
    } catch (error) {
        console.log('\n❌ Tests failed. Please check the errors above.');
        process.exit(1);
    }
}

runTests();
