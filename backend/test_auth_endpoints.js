const http = require('http');

function request(options, data) {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    resolve({ status: res.statusCode, body: JSON.parse(body) });
                } catch (e) {
                    resolve({ status: res.statusCode, body: body });
                }
            });
        });
        req.on('error', (err) => reject(err));
        if (data) req.write(JSON.stringify(data));
        req.end();
    });
}

async function test() {
    const username = `TestUser${Date.now()}`;
    const email = `testuser${Date.now()}@test.com`;
    const password = 'password123';
    const bio = 'Test bio for user';
    const avatar = 'https://via.placeholder.com/150';

    console.log('\n=== TESTING REGISTRATION ===');
    console.log(`Username: ${username}`);
    console.log(`Email: ${email}\n`);

    try {
        const regRes = await request({
            hostname: 'localhost',
            port: 5000,
            path: '/api/auth/register',
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, { username, email, password, bio, avatar });

        console.log('Registration Response:');
        console.log(`Status: ${regRes.status}`);
        console.log('Body:', JSON.stringify(regRes.body, null, 2));

        if (regRes.status !== 201) {
            console.log('\n❌ REGISTRATION FAILED!');
            return;
        }
        console.log('\n✅ Registration successful!');

        console.log('\n=== TESTING LOGIN ===');
        const loginRes = await request({
            hostname: 'localhost',
            port: 5000,
            path: '/api/auth/login',
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, { email, password });

        console.log('Login Response:');
        console.log(`Status: ${loginRes.status}`);
        console.log('Body:', JSON.stringify(loginRes.body, null, 2));

        if (loginRes.status === 200 && loginRes.body.token) {
            console.log('\n✅ Login successful! Token received.');
        } else {
            console.log('\n❌ LOGIN FAILED!');
        }
    } catch (error) {
        console.error('\n❌ ERROR:', error.message);
    }
}

test();
