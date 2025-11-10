const mongoose = require('mongoose');

const foodPartnerSchema = new mongoose.Schema({
 name: {
  type: String,
  require: true
 },
 email: {
  type: String,
  require: true,
  unique: true
 },
 password: {
  type: String,
  require: true
 },
 contactNumber: {
  type: String,
  require: true
 },
})

const foodPartnerModel = mongoose.model('foodPartner', foodPartnerSchema);
module.exports = foodPartnerModel;