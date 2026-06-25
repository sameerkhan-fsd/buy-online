const {
    loginValidation,
    registerValidation,
  } = require("../middleware/validation");
  const pool = require("../config/database");
  const jwt = require("jsonwebtoken");
  const md5 = require("md5");
  
  exports.loginUser = (email,password,callback) => {
    console.log("work1");
    // const { error } = loginValidation(email);
    // console.log(error);
    // if (error) throw { message: error.details[0].message, statusCode: 400 };
    console.log("work2");
  
    // const { email, password } = params;
    // console.log(params);
    const hashedPassword = md5(password.toString());

    // Check if the user exists
    pool.query('SELECT * FROM customer_tbl WHERE email = ?', [email], (err, result) => {
      console.log(email);
      if (err) {
          console.log("error")
          return callback(err, null);
      }
      if (result.length === 0) {
          console.log("length");
          return callback(null, 'User not found');
      }

      console.log(password)
      console.log(result[0]);
      const user = result[0];

      // // Compare hashed password with the stored password
      // if (user.password !== hashedPassword) {
      //     return callback(null, 'Invalid credentials');
      // }

      // Create JWT token
      const token = jwt.sign({ userId: user.customer_id }, 'your_jwt_secret', { expiresIn: '1h' });
      console.log(token);
      console.log(user.customer_id);
      callback(null, {token, userId: user.customer_id});  // Success
  });
  
    // return new Promise((resolve, reject) => {
    //   pool.query(
    //     "SELECT * FROM customer_tbl WHERE Email = ? AND password = ?",
    //     [email, hashedPassword],
    //     (err, result) => {
    //       if (err) {
    //         reject({
    //           data: err,
    //           message: "Something went wrong, please try again",
    //           statusCode: 400,
    //         });
    //       }
  
    //       if (result.length === 0) {
    //         reject({
    //           message: "Wrong credentials, please try again",
    //           statusCode: 400,
    //         });
    //       }
  
    //       if (result.length > 0) {
    //         const token = jwt.sign({ data: result }, "secret");
    //         resolve({
    //           message: "Logged in successfully",
    //           data: result,
    //           token,
    //         });
    //       }
    //     }
    //   );
    // });
  };

  // Register a new customer
exports.registerUser = (customerData, callback) => {
  const { username, email, password } = customerData;

  // Hash the password with MD5 before storing
  // const hashedPassword = md5(password);

  // Insert into database
  const query = 'INSERT INTO customer_tbl (FirstName, Email, password) VALUES (?, ?, ?)';
  pool.query(query, [username, email, password], (err, result) => {
    if (err) {
      return callback(err);
    }
    callback(null, result);
  });
};


exports.getUserProfile = (userId, callback) => {
  // Query database for user details
  pool.query('SELECT customer_id, FirstName, Email FROM customer_tbl WHERE customer_id = ?', [userId], (err, results) => {
    if (err) {
      return callback(err, null);  // Return error if database query fails
    }

    if (results.length > 0) {
      return callback(null, results[0]);  // Return the user data
    } else {
      return callback('User not found', null);  // Return error if no user is found
    }
  });
};
  
  
  // exports.registerUser = async (params) => {
  //   const { error } = registerValidation(params);
  //   if (error) throw { message: error.details[0].message, statusCode: 400 };
  
  //   const { fullName, email, password } = params;
  //   const hashedPassword = md5(password.toString());
  
  //   return new Promise((resolve, reject) => {
  //     pool.query(
  //       `SELECT Email FROM customer_tbl WHERE Email = ?`,
  //       [email],
  //       (err, result) => {
  //         if (result.length > 0) {
  //           reject({
  //             message: "Email address is in use, please try a different one",
  //             statusCode: 400,
  //           });
  //         } else if (result.length === 0) {
  //           pool.query(
  //             `INSERT INTO customer_tbl (FirstName, Email, password) VALUES (?,?,?)`,
  //             [fullName, email, hashedPassword],
  //             (err, result) => {
  //               if (err) {
  //                 reject({
  //                   message: "Something went wrong, please try again",
  //                   statusCode: 400,
  //                   data: err,
  //                 });
  //               } else {
  //                 const token = jwt.sign({ data: result }, "secret");
  //                 resolve({
  //                   data: result,
  //                   message: "You have successfully registered.",
  //                   token: token,
  //                   statusCode: 200,
  //                 });
  //               }
  //             }
  //           );
  //         }
  //       }
  //     );
  //   });
  // };
  