// routes/index.js
const express = require('express');
const crypto = require('crypto');
const router = express.Router();
const razorpay = require('../config/razorpay');

// Homepage
router.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

// Donation Page
router.get('/donate', (req, res) => {
  res.render('donate', { title: 'Donate' });
});

// Create Order
router.post('/create-order', async (req, res) => {
  const options = {
    amount: req.body.amount * 100, // amount in paisa (₹1 = 100)
    currency: 'INR',
    receipt: `order_rcptid_${Date.now()}`
  };

  try {
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error creating order');
  }
});

// Verify Payment
router.post('/verify', (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const hmac = crypto.createHmac("sha256", process.env.RAZORPAY_SECRET);
  hmac.update(razorpay_order_id + "|" + razorpay_payment_id);
  const generatedSignature = hmac.digest("hex");

  if (generatedSignature === razorpay_signature) {
    res.render("success", { title: "Success" });
  } else {
    res.render("failure", { title: "Failure" });
  }
});

module.exports = router;
