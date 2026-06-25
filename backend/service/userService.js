const { updateUserValidation } = require("../middleware/validation");
const pool = require("../config/database");
const md5 = require("md5");

module.exports = {
    // Register a new user
    registerUser:(username, email, password, callback) => {
        // Hash the password using MD5
        const hashedPassword = md5(password);

        // Check if the email already exists
        db.query('SELECT * FROM customer_tbl WHERE email = ?', [email], (err, results) => {
            if (err) {
                return callback(err, null);
            }
            if (results.length > 0) {
                return callback(null, 'User already exists');
            }

            // Insert new user into the database
            const query = 'INSERT INTO customer_tbl (FirstName, email, password) VALUES (?, ?, ?)';
            db.query(query, [username, email, hashedPassword], (err, result) => {
                if (err) {
                    return callback(err, null);
                }
                callback(null, 'User registered successfully');
            });
        });
    },

    // Authenticate user login
    authenticateUser:(email, password, callback) => {
        // Hash the password
        const hashedPassword = md5(password);

        // Check if the user exists
        db.query('SELECT * FROM customer_tbl WHERE email = ?', [email], (err, results) => {
            if (err) {
                return callback(err, null);
            }
            if (results.length === 0) {
                return callback(null, 'User not found');
            }

            const user = results[0];

            // Compare hashed password with the stored password
            if (user.password !== hashedPassword) {
                return callback(null, 'Invalid credentials');
            }

            // Create JWT token
            const token = jwt.sign({ userId: user.id }, 'your_jwt_secret', { expiresIn: '1h' });
            callback(null, token);  // Success
        });
    }
}



// exports.updateUser = async (params) => {
//   const { error } = updateUserValidation(params);
//   if (error) throw { message: error.details[0].message, statusCode: 400 };

//   const { userId, fullName, email, password } = params;
//   const hashedPassword = md5(password.toString());

//   return new Promise((resolve, reject) => {
//     pool.query(
//       `SELECT * FROM customer_tbl WHERE customer_id = ? AND password = ?`,
//       [userId, hashedPassword],
//       (err, result) => {
//         if (err) reject({ message: err, statusCode: 500 });

//         if (result.length === 0) {
//           reject({
//             message: "Wrong credentials, please try again",
//             statusCode: 400,
//           });
//         } else {
//           if (email === result[0].email && fullName === result[0].fname) {
//             reject({
//               message: "No new data has been provided",
//               statusCode: 400,
//             });
//           }

//           let query = "";

//           if (email !== result[0].email && fullName !== result[0].fname) {
//             query = `FirstName = '${fullName}', Email = '${email}'`;
//           } else if (email !== result[0].email) {
//             query = `Email = '${email}'`;
//           } else {
//             query = `FirstName = '${fullName}'`;
//           }

//           pool.query(
//             `UPDATE customer_tbl SET ${query} WHERE customer_id = ?`,
//             [userId],
//             (err, result) => {
//               if (err) throw { message: err, statusCode: 500 };
//               resolve({
//                 message: "User details have been successfully updated",
//                 data: result,
//               });
//             }
//           );
//         }
//       }
//     );
//   });
// };
