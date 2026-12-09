const express = require('express');
const router = express.Router();
const productController = require('../controller/product');

router.get('/', productController.getproducts.getProducts);
router.get('/:kode', productController.getproduct.getProduct);

module.exports = router;