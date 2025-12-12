const http = require('http');

function request(options, data, token) {
    return new Promise((resolve, reject) => {
        if (token) {
            options.headers = { ...options.headers, 'Authorization': `Bearer ${token}` };
        }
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
    try {
        // 1. Register/Login to get Token
        const username = `Chef${Date.now()}`;
        const loginRes = await request({
            hostname: 'localhost', port: 5000, path: '/api/auth/register', method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, {
            username, email: `${username}@test.com`, password: 'password123'
        });

        if (loginRes.status !== 201) throw new Error(`Auth failed: ${JSON.stringify(loginRes.body)}`);
        const token = loginRes.body.token;
        console.log('Logged in.');

        // 2. Create Recipe
        const createRes = await request({
            hostname: 'localhost', port: 5000, path: '/api/recipes', method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, {
            title: 'Test Pasta',
            description: 'Delicious test pasta',
            cooking_time: 30,
            servings: 2,
            ingredients: ['Pasta', 'Sauce'],
            steps: ['Boil water', 'Cook pasta'],
            photo: 'http://example.com/pasta.jpg' // Use URL fallback
        }, token);

        console.log('Create Status:', createRes.status);
        if (createRes.status !== 201) console.log(createRes.body);
        const recipeId = createRes.body.id;

        // 3. Update Recipe
        const updateRes = await request({
            hostname: 'localhost', port: 5000, path: `/api/recipes/${recipeId}`, method: 'PUT',
            headers: { 'Content-Type': 'application/json' }
        }, {
            title: 'Test Pasta Updated',
            description: 'Even more delicious'
        }, token);
        console.log('Update Status:', updateRes.status);

        // 4. Delete Recipe
        const deleteRes = await request({
            hostname: 'localhost', port: 5000, path: `/api/recipes/${recipeId}`, method: 'DELETE',
        }, null, token);
        console.log('Delete Status:', deleteRes.status);

    } catch (err) {
        console.error('Test Error:', err);
    }
}

test();
