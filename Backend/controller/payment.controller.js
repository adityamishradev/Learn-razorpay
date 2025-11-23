
const Razorpay = require('razorpay');
const productModel = require('../models/product.model');
const paymentModel = require('../models/payment.model');
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});


// Create a new payment order
async function createOrder  (req, res) {
    const  product = await productModel.findOne();
    

  const options = {
    amount: product.price.amount * 100, // amount in smallest currency unit
    currency: product.price.currency,
    receipt: `receipt_order_${Date.now()}`,
  };
  
  try {
    
    const order = await razorpay.orders.create(options);
    res.status(201).json(order);
// Store order details in your database
    const newPayment = await paymentModel.create({
      orderId: order.id,
    price:{
        amount: order.amount,
      currency: order.currency,
    },
      status: 'PENDING',
    });

  } catch (error) {
    res.status(500).send('Error creating order');
    console.error(error)
  }
}
// varify payment 50:00

 async function verifyPayment (req, res)  {
  const {  razorpayOrderId, razorpayPaymentId, signature } = req.body;
  const secret = process.env.RAZORPAY_KEY_SECRET

  try {
    const { validatePaymentVerification } = require('../node_modules/razorpay/dist/utils/razorpay-utils.js')

    const result = validatePaymentVerification({ "order_id": razorpayOrderId, "payment_id": razorpayPaymentId }, signature, secret);
    if (result) {
      const payment = await paymentModel.findOne({ orderId: razorpayOrderId });
      payment.paymentId = razorpayPaymentId;
      payment.signature = signature;
      payment.status = 'COMPLETED';
      await payment.save();
      res.json({ status: 'success' });
    } else {
      res.status(400).send('Invalid signature');
    }
  } catch (error) {
    console.log(error);
    res.status(500).send('Error verifying payment');
  }
};

module.exports = {
  createOrder,
  verifyPayment,
};
