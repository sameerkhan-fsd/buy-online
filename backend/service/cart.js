const pool = require("../config/database");

module.exports = {
    // addItemToCart: (async (item) => {
    //     const [rows] = await pool.execute(
    //         'INSERT INTO cart_tbl (name, price, quantity) VALUES (?, ?, ?)',
    //         [item.name, item.price, item.quantity]
    //     );
    //     return getCartItems();
    // }),

    addItemToCart: (data, callBack) => {
        console.log("serviec ", data)
        pool.query(
            `INSERT INTO cart_tbl (name ,price, quantity) values('${data.product_name}','${data.price}','${data.quantity}')`,

            (error, results, fields) => {
                if (error) {
                    callBack(error);
                }
                return callBack(null, results);
            }
        );
    },

    // Update an item in the cart (e.g., update quantity)
    updateItemQuantity: (itemId, quantity, callback) => {
        console.log(quantity)
        const query = `UPDATE cart_tbl SET quantity = '${quantity}' WHERE id = '${itemId}'`;
        pool.query(query, (err, results) => {
            if (err) {
                callback(err, null); // Call the callback with error if it happens
            } else {
                callback(null, results); // Call the callback with results if successful
            }
        });
    },

    // Remove an item from the cart
    removeItemFromCart: (itemId, callback) => {
        const query = `DELETE FROM cart_tbl WHERE id = ?`;
        pool.query(query, (err, results) => {
            if (err) {
                callback(err, null); // Call the callback with error if it happens
            } else {
                callback(null, results); // Call the callback with results if successful
            }
        });
    },

    // getCartItems: (async () => {
    //     const [rows] = await pool.execute('SELECT * FROM cart_tbl');
    //     return rows;
    // })

    getCartItems: (userId,callBack) => {
        pool.query(
            `select * from cart_tbl where customer_id = ?`, [userId],
            (error, results, fields) => {
                if (error) {
                    callBack(error);
                }
                return callBack(null, results);
            }
        )
    }

}