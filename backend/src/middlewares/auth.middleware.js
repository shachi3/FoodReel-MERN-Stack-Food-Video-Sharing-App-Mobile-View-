const foodPartnerModel = require('../models/foodPartner.model');
const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken');

//Food Partner Auth Middleware
async function authFoodPartnerMiddleware(req, res, next) {
 console.log("Cookies received FP:", req.cookies);

 //Get fp_token
 const token = req.cookies?.fp_token;

 if (!token) {
  return res.status(401).json({
   message: "Unauthorized Access. Food Partner token missing."
  });
 }

 try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  console.log("Decoded FP Token:", decoded);

  const foodPartner = await foodPartnerModel.findById(decoded.id);

  if (!foodPartner) {
   return res.status(404).json({ message: "Food Partner not found. Login again." });
  }

  req.foodPartner = foodPartner;
  next();

 } catch (err) {
  console.log("Token Verification Error:", err.message);
  return res.status(401).json({ message: "Invalid or Expired Food Partner Token" });
 }
}


//User Auth Middleware
async function authUserMiddleware(req, res, next) {
 console.log("Cookies received USER:", req.cookies);

 const token = req.cookies?.user_token;

 if (!token) {
  return res.status(401).json({ message: "Unauthorized. User token missing." });
 }

 try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  console.log("Decoded USER Token:", decoded);

  const user = await userModel.findById(decoded.id);

  if (!user) {
   return res.status(404).json({ message: "User not found. Login again." });
  }

  req.user = user;
  next();

 } catch (err) {
  console.log("User Token Error:", err.message);
  return res.status(401).json({ message: "Invalid or Expired User Token" });
 }
}

module.exports = { authFoodPartnerMiddleware, authUserMiddleware };
