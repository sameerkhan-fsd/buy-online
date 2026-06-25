const express = require('express');
const { create_Order, getAll_Orders } = require('../controllers/orderController');
const router = express.Router();
const verifyToken = require('../config/verifyTokens');

router.route('/order',verifyToken).post(create_Order);
router.route('/getOrder').get(getAll_Orders);

module.exports = router;