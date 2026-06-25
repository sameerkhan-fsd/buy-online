const express = require("express");
const router = express.Router();
const pool = require("../config/database");
const userController = require("../controllers/userController");

// Get all users
router.get("/", (req, res) => {
  pool.query("SELECT * FROM customer_tbl", (err, results) => {
    if (err) console.log(err);
    else res.json(results);
  });
});

// Route for user signup
// router.post('/signup', userController.register);

// Route for user login
// router.post('/login', userController.login);

module.exports = router;
