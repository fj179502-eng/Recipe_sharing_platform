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
    const username = `LoginTest${Date.now()}`;
    const email = `logintest${Date.now()}@test.com`;
    const password = 'password123';

    console.log(`1. Registering ${username}...`);
    const regRes = await request({
        hostname: 'localhost', port: 5000, path: '/api/auth/register', method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }, { username, email, password });

    if (regRes.status !== 201) {
        console.error('Registration failed:', regRes.body);
        return;
    }
    console.log('Registration success.');

    console.log(`2. Logging in as ${username}...`);
    const loginRes = await request({
        hostname: 'localhost', port: 5000, path: '/api/auth/login', method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }, { email, password });

    if (loginRes.status === 200 && loginRes.body.token) {
        console.log('Login success! Token received.');
    } else {
        console.error('Login failed:', loginRes.status, loginRes.body);
    }
}

test();
