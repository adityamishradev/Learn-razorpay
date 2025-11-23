const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
    image: String,
    name: String,
    description: String,
    category: String,
    title: String,
    price:{
         amount: {
        type: Number,
        min: 0
    },
    currency: {
        type: String,
        default: 'INR',
        enum: ['INR', 'USD']
    },
    }
});
const Product = mongoose.model('Product', productSchema);

module.exports = Product;