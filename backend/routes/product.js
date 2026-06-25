const express = require('express');
const multer = require('multer');
const { getProducts, getSingleProduct, createProduct } = require('../controllers/productController');
const router = express.Router();


// Configure Multer for file storage
const storage = multer.diskStorage({
    destination: function (req, file, callback) {
      callback(null, 'uploads/'); // Save images in 'uploads' folder
    },
    filename: function (req, file, cb) {
      callback(null, Date.now() + path.extname(file.originalname));
    }
  });
  const upload = multer({ storage: storage });

router.route('/products').get(getProducts);
router.route('/product/:id').get(getSingleProduct);
router.route('/addproduct',upload.single('image')).post(createProduct);

module.exports = router;