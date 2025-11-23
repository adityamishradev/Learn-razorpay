// const mongoose = require('mongoose');

// const paymentSchema = new mongoose.Schema({
//   orderId: {
//     type: String,
//     required: true,
//   },
//   paymentId: {
//     type: String,
//   },
//   signature: {
//     type: String,
//   },
//  price:{
//     amount: {
//       type: Number,
//       required: true,
//     },
//   currency: {
//     type: String,
//     required: true,
//   },
// },
//   status: {
//     type: String,
//     default: 'PENDING',
//     // enum mtlb ki isme sirf yehi 3 values aa skti hi

//         enum: ['PENDING', 'COMPLETED', 'FAILED'],
//   },
// }, { timestamps: true });

// const Payment = mongoose.model('Payment', paymentSchema);

// module.exports = Payment;





// ...existing code...
const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  orderId: {
    type: String,
    required: true,
  },
  paymentId: {
    type: String,
  },
  signature: {
    type: String,
  },
  price: {
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      required: true,
    },
  },
  status: {
    type: String,
    enum: ['PENDING', 'COMPLETED', 'FAILED'],
    default: 'PENDING',
  },
}, { timestamps: true });

const Payment = mongoose.model('Payment', paymentSchema);

module.exports = Payment;
// ...existing code...