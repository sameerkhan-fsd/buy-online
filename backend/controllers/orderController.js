const { createOrder, getAllOrders } = require("../service/orderService");

exports.create_Order = (req, res, next) => {

  const order = req.body;
  createOrder(order, (err, result) => {
    // console.log("controller", result)
    if (err) {
      console.log(err);
    }
    return res.json({
      success: true,
      data: result
    })
    // if (err) return res.status(500).send('Error creating order');
    //   res.send('Order placed successfully');
  });
  // res.json({
  //     success : true,
  //     message : "Order works"
  // })
}



exports.getAll_Orders = (req, res, next) => {
  getAllOrders((err, results) => {
    console.log(err);
    if (err) return res.status(500).send('Error retrieving orders');
    res.json(results);
  });
}