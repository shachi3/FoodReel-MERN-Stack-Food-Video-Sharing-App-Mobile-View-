const mongoose = require('mongoose');

function connectDB() {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
      console.log("MongoDb Connected")
    })
    .catch((err) => {
      console.log('error connected db', err)
    })
}

module.exports = connectDB;