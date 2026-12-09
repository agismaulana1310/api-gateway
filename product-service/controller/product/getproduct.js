const {Product} = require('../../models');

exports.getProduct = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.kode);
        if (!product) return res.status(404).json({ error: 'Product not found.' });
        res.status(200).json(product);
    } catch (error) {
        console.error('Error fetching product:', error);
        res.status(500).json({ error: 'An error occurred while fetching the product.' });
    }
};