const express = require('express');
const { handleImageUpload, addProduct, fetchAllProducts, editProduct, deleteProduct } = require('../../controllers/admin/productController')

const { upload } = require('../../config/cloudinary')

const router = express.Router();

router.post('/upload-image', upload.single('my_file'), handleImageUpload)
router.post('/addProduct', addProduct)
router.get('/fetchProducts', fetchAllProducts)
router.put('/editProduct/:id', editProduct)
router.delete('/deleteProduct/:id', deleteProduct)

module.exports = router;