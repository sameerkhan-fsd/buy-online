const stripe = require('stripe')('sk_test_your_secret_key'); // Use your secret key

exports.createIntent = function (amount, callback) {
  stripe.paymentIntents.create({
    amount: amount, // in cents (e.g., 500 = $5.00)
    currency: 'usd',
  }, function (err, paymentIntent) {
    if (err) return callback(err);
    callback(null, paymentIntent.client_secret);
  });
};
