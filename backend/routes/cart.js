// routes/cartRoutes.js
const express = require('express');
const app = express();
app.use(express.json());
const router = express.Router();
const cartController = require('../controllers/cartController');
const verifyToken = require('../config/verifyTokens');

router.post('/add',verifyToken,cartController.addItem);
// Update item quantity
router.put('/update/:id', cartController.updateQuantity);
// In your route definition
// router.route('/add').post((req, res, next) => {
//     console.log(req.body);
//     console.log('POST request to /cart/add received');
//     next();
// }, cartController.addItem);
// Remove an item from the cart
router.delete('/:id', cartController.removeItem);

router.delete('/remove/:id', cartController.removeItem);
router.get('/view/:id', cartController.viewCart);

module.exports = router;