const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  items: [
    {
      productId: { type: Number },
      name: { type: String },
      price: { type: Number },
      quantity: { type: Number }
    }
  ],
  totalAmount: { type: Number, required: true },
  deliveryAddress: { type: Object, required: true },
  orderStatus: { type: String, default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);
