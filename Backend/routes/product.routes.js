const express = require('express');
const router = express.Router();
const { createProduct, getItem} = require('../controller/product.controller');

router.post('/', createProduct);
router.get('/get-item', getItem);

module.exports = router;