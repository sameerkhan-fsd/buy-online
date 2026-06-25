const express = require("express");
const app = express();
const dotenv = require('dotenv');
const path = require('path');
const cors = require('cors');
dotenv.config({path: path.join(__dirname,'config','config.env')});

const products = require('./routes/product');
const orders = require('./routes/order');
const cart = require('./routes/cart');
const auth = require('./routes/auth');
const paymentRoutes = require('./routes/payment');



app.use('/api', paymentRoutes);
app.use(cors());
app.use(express.json());
app.use('/api/v1/',products);
app.use('/api/v1',orders);
app.use('/cart', cart);
app.use("/api/v1/auth", auth);
app.use("/profile",auth);

app.listen(process.env.PORT,()=>{
    console.log('server listening to Port: 8000 in productionS');
})