const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  restaurantId: { type: Number, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  category: { type: String },
  image: { type: String },
  isVeg: { type: Boolean, default: true }
});

module.exports = mongoose.model('MenuItem', menuItemSchema);
