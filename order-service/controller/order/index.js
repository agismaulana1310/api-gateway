const Validator = require('fastest-validator');
const {Order} = require('../../models');
const clients = require('../../services/clients');

const v = new Validator();
const createSchema = {
    product_kode: { type: 'number', integer: true, positive: true, convert: true },
    jumlah: { type: 'number', integer: true, positive: true, convert: true }
};
const statusSchema = {
    status: { type: 'enum', values: ['pending', 'paid', 'shipped', 'completed', 'cancelled'] }
};

const fail = (res, error) => {
    console.error(error);
    return res.status(500).json({ error: 'Internal server error.' });
};

exports.getOrders = async (req, res) => {
    try {
        const orders = await Order.findAll({ where: { email: req.email } });
        res.status(200).json(orders);
    } catch (error) { fail(res, error); }
};

exports.getOrder = async (req, res) => {
    try {
        const order = await Order.findOne({ where: { id: req.params.id, email: req.email } });
        if (!order) return res.status(404).json({ error: 'Order not found.' });
        res.status(200).json(order);
    } catch (error) { fail(res, error); }
};

exports.createOrder = async (req, res) => {
    const valid = v.validate(req.body, createSchema);
    if (valid !== true) return res.status(400).json({ error: 'Validation failed.', details: valid });
    try {
        const { product_kode, jumlah } = req.body;
        const authorization = req.headers['authorization'];

        // Pelanggan diambil dari user service berdasarkan token
        const pelanggan = await clients.getPelanggan(authorization);
        if (pelanggan.status === 404) return res.status(404).json({ error: 'Customer not found.' });
        if (!pelanggan.data) return res.status(502).json({ error: 'User service unavailable.' });

        // Produk diambil dari product service; harga selalu dari sumbernya
        const product = await clients.getProduct(authorization, product_kode);
        if (product.status === 404) return res.status(404).json({ error: 'Product not found.' });
        if (!product.data) return res.status(502).json({ error: 'Product service unavailable.' });
        const p = product.data;
        if (p.status !== 'Tersedia') return res.status(409).json({ error: 'Product is not available.' });
        if (p.stock < jumlah) return res.status(409).json({ error: 'Insufficient stock.', stock: p.stock });

        const order = await Order.create({
            email: req.email,
            pelanggan_id: pelanggan.data.id,
            nama_pelanggan: pelanggan.data.name,
            product_kode: p.kode,
            nama_product: p.nama_product,
            kategori: p.kategori,
            harga: p.harga,
            jumlah,
            total: p.harga * jumlah
        });
        res.status(201).json(order);
    } catch (error) { fail(res, error); }
};

exports.updateStatus = async (req, res) => {
    const valid = v.validate(req.body, statusSchema);
    if (valid !== true) return res.status(400).json({ error: 'Validation failed.', details: valid });
    try {
        const order = await Order.findOne({ where: { id: req.params.id, email: req.email } });
        if (!order) return res.status(404).json({ error: 'Order not found.' });
        await order.update({ status: req.body.status });
        res.status(200).json(order);
    } catch (error) { fail(res, error); }
};

exports.deleteOrder = async (req, res) => {
    try {
        const deleted = await Order.destroy({ where: { id: req.params.id, email: req.email } });
        if (!deleted) return res.status(404).json({ error: 'Order not found.' });
        res.status(200).json({ message: 'Order deleted.' });
    } catch (error) { fail(res, error); }
};
