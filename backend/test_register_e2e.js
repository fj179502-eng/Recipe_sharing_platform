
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
        req.on('error', (err) => {
            console.error('Request Error:', err.message);
            reject(err);
        });
        if (data) req.write(JSON.stringify(data));
        req.end();
    });
}

async function test() {
    const email = `fixedUser${Date.now()}@example.com`;
    const username = `Fixed${Date.now()}`;

    console.log(`Attempting to register ${username}...`);
    try {
        const regRes = await request({
            hostname: 'localhost', port: 5000, path: '/api/auth/register', method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, {
            username,
            email,
            password: 'password123',
            bio: 'Server crash fixed!'
        });

        console.log('Status:', regRes.status);
        console.log('Body:', JSON.stringify(regRes.body, null, 2));
    } catch (err) {
        console.log('Failed to connect. Server might be down.');
    }
}

test();
