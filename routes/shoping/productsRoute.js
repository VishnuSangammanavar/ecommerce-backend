const express = require('express');
const { getFilteredProducts } = require('../../controllers/shoping/productController')

const router = express.Router();

router.get('/getProducts', getFilteredProducts)

module.exports = router;