const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  cuisine: { type: String },
  rating: { type: Number },
  delivery_time: { type: String },
  distance: { type: Number },
  image: { type: String },
  offers: { type: String },
  price_for_two: { type: String }
});

module.exports = mongoose.model('Restaurant', restaurantSchema);
