const { registerUser, authenticateUser } = require("../service/userService");

// Controller to handle user registration
exports.register = (req, res) => {
  const { username, email, password } = req.body;

  registerUser(username, email, password, (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Internal server error' });
    }
    if (result === 'User already exists') {
      return res.status(400).json({ message: result });
    }
    res.status(201).json({ message: result });
  });
};

// Controller to handle user login
exports.login = (req, res) => {
  const { email, password } = req.body;
  // const email = req.params.email;
  // const password = req.params.password;


  authenticateUser(email, password, (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Internal server error' });
    }
    if (result === 'User not found' || result === 'Invalid credentials') {
      return res.status(400).json({ message: result });
    }
    res.json({ token: result });
  });
};

// exports.update_user = async (req, res, next) => {
//   const { userId } = req.params;
//   const { fullName, email, password } = req.body;

//   updateUser({ userId, fullName, email, password })
//     .then((result) => {
//       const { statusCode = 200, message, data } = result;
//       res.status(statusCode).send({ message, data });
//     })
//     .catch((err) => {
//       const { statusCode = 400, message, data } = err;
//       res.status(statusCode).send({ message, data }) && next(err);
//     });
// };
