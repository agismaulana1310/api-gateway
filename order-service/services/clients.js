const axios = require('axios');

const timeout = Number(process.env.TIME_OUT || 5000);
const user = () => axios.create({ baseURL: process.env.URL_SERVICE_USER || 'http://localhost:3001', timeout });
const product = () => axios.create({ baseURL: process.env.URL_SERVICE_PRODUCT || 'http://localhost:3002', timeout });

// Teruskan token user ke service lain; hasil: { data } atau { status, message }
async function call(client, url, authorization) {
    try {
        const res = await client().get(url, { headers: { Authorization: authorization } });
        return { data: res.data };
    } catch (error) {
        if (error.response) return { status: error.response.status };
        return { status: 502 };
    }
}

exports.getPelanggan = (authorization) => call(user, '/pengguna/me', authorization);
exports.getProduct = (authorization, kode) => call(product, `/products/${encodeURIComponent(kode)}`, authorization);
