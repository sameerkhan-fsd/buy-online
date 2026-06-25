const mysql = require("mysql2");
const pool = require("../config/database");



module.exports = {

  createOrder: (order, callBack) => {
    console.log("serviec ", order.name);
    orderItem = order.orderItems
    address = order.formData
    pool.query(
      `INSERT INTO order_tbl (product_name ,customer_id, quantity,total) values('${orderItem.name}','${orderItem.customer_id}','${orderItem.quantity}','${orderItem.totalAmount}')`,

      (error, results, fields) => {
        if (error) {
          callBack(error);
        }
        // Insert the address into address_tbl
        const addressQuery = `INSERT INTO address_tbl (fullname, contactno ,street,landmark,pincode,city) VALUES ('${address.name}', '${address.phone}', '${address.street}', '${address.landmark}', '${address.pincode}', '${address.city}')`;
        pool.query(addressQuery,
          (err, addressResult) => {
          if (err) {
            return callBack(err, null); // If error, call the callback with error
          }
        });
        return callBack(null, results);
      }
    );
  },


  //    // Insert the address into address_tbl
  //    const addressQuery = `INSERT INTO address_tbl (customer_name, street_address, city, state, zip_code, country) 
  //    VALUES (?, ?, ?, ?, ?, ?)`;
  // db.query(addressQuery, [
  // customerName,
  // customerAddress.streetAddress,
  // customerAddress.city,
  // customerAddress.state,
  // customerAddress.zipCode,
  // customerAddress.country
  // ], (err, addressResult) => {
  // if (err) {
  // return callback(err, null); // If error, call the callback with error
  // }
  // });

  getAllOrders: (callBack) => {
    const query = 'SELECT * FROM order_tbl';
    pool.query(query, (err, results) => {
      if (err) return callBack(err);
      callBack(null, results);
    });
  }
}
