const test = require('node:test');
const assert = require('node:assert/strict');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const modelsPath = require.resolve('../models');
const secret = 'login-test-secret';
const email = 'user@example.com';
const password = 'password123';

test('login issues a token accepted by the gateway', async () => {
    const previousSecret = process.env.JWT_SECRET;
    process.env.JWT_SECRET = secret;
    require.cache[modelsPath] = {
        id: modelsPath,
        filename: modelsPath,
        loaded: true,
        exports: {
            User: {
                findOne: async () => ({ id: 1, email, password: await bcrypt.hash(password, 4) })
            }
        }
    };

    try {
        const login = require('../controller/users/login');
        let status;
        let body;
        const res = {
            status(value) { status = value; return this; },
            json(value) { body = value; return this; }
        };
        await login({ body: { email, password } }, res);

        assert.equal(status, 200);
        const payload = jwt.verify(body.data.token, secret, {
            algorithms: ['HS256'],
            issuer: 'pengguna',
            audience: 'gateway'
        });
        assert.equal(payload.email, email);
        assert.equal(payload.exp - payload.iat, 60);
    } finally {
        delete require.cache[modelsPath];
        if (previousSecret === undefined) delete process.env.JWT_SECRET;
        else process.env.JWT_SECRET = previousSecret;
    }
});
