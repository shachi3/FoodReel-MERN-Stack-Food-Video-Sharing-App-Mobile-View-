const mongooose = require('mongoose');

const saveSchema = new mongooose.Schema({
 user: {
  type: mongooose.Schema.ObjectId,
  ref: 'user',
  required: true
 },
 food: {
  type: mongooose.Schema.ObjectId,
  ref: 'food',
  required: true
 }
},
 {
  timestamps: true
 })

const saveModel = mongooose.model('save', saveSchema);
module.exports = saveModel;
