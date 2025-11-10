const mongooose = require('mongoose')
const likeSchema = mongooose.Schema({
 user: {
  type: mongooose.Schema.ObjectId,
  ref: 'user',
  required: true,
 },
 food: {
  type: mongooose.Schema.ObjectId,
  ref: 'food',
  required: true,
 }
},
 {
  timestamps: true
 })

const Like = mongooose.model('like', likeSchema);
module.exports = Like;