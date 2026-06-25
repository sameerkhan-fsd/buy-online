const stripeService = require('../service/paymentService');

exports.createPaymentIntent = function (req, res) {
  const amount = req.body.amount;

  if (!amount) return res.status(400).json({ error: "Amount required" });

  stripeService.createIntent(amount, function (err, clientSecret) {
    if (err) {
      return res.status(500).json({ error: "Stripe error" });
    }
    res.json({ clientSecret });
  });
};
