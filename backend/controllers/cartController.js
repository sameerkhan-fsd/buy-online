const cart = require('../service/cart');
const { addItemToCart } = require('../service/cart');
//const cartService = require('../services/cart');

exports.addItem = (req, res) => {
    const item = req.body;
    console.log('Item to add:', item);
    // res.status(201).json({ message: 'Item added to cart', item });
    // const item = req.body;
    addItemToCart(item, (err, results) => {
        if (err) {
            console.log(err);
        }
        return res.json({
            success: true,
            data: results
        })
    })
    // const updatedCart = cart.addItemToCart(item);
    // res.status(200).json(updatedCart);
};

// Update item quantity
exports.updateQuantity = (req, res) => {
    const itemId = req.params.id;
    const { quantity } = req.body;

    if (quantity <= 0) {
        return res.status(400).json({ message: 'Quantity must be greater than 0.' });
    }

    cart.updateItemQuantity(itemId, quantity, (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Error updating item quantity.', error: err.message });
        }
        res.json({ message: 'Item quantity updated successfully.' });
    });
};


exports.removeItem = (req, res) => {
    const itemId = req.params.id;
    const updatedCart = cart.removeItemFromCart(itemId);
    res.status(200).json(updatedCart);
};

exports.viewCart = (req, res, next) => {
    // const cartItems = cart.getCartItems();
    // res.status(200).json(cartItems);
    const userId = req.params.id;
    cart.getCartItems(userId,(err, result) => {
        if (err) {
            return err;
        }
        return res.json({
            success: true,
            data: result
        })
    });
};

