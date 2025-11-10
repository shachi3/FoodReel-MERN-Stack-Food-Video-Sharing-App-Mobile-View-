const userModel = require('../models/user.model')
const foodPartnerModel = require('../models/foodPartner.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken');


//User Auth Controller
async function registerUser(req, res) {
 const { fullName, email, password } = req.body;
 const isUserAlreadyExists = await userModel.findOne({ email });
 if (isUserAlreadyExists) {
  return res.status(400).json({
   message: "user already exists"
  })
 }
 const hashedPassword = await bcrypt.hash(password, 10);

 const user = await userModel.create({
  fullName,
  email,
  password: hashedPassword
 })
 // create token
 const token = jwt.sign({
  id: user._id,
 }, process.env.JWT_SECRET)
 res.cookie("user_token", token, {
  httpOnly: true,
  secure: false, //true only in production with HTTPS
  sameSite: "lax", //use "lax" for localhost; "none" for production HTTPS
 });
 res.status(201).json({
  message: "user register successfully",
  user: {
   _id: user.id,
   email: user.email,
   fullName: user.fullName
  }
 })
}

async function loginUser(req, res) {
 const { email, password } = req.body;

 const user = await userModel.findOne({ email })
 if (!user) {
  return res.status(400).json({
   message: "Invalid email or password"
  })
 }
 const isPasswordValid = await bcrypt.compare(password, user.password);

 if (!isPasswordValid) {
  return res.status(400).json({
   message: "Inavlid email or password"
  })
 }
 const token = jwt.sign({
  id: user._id,
 }, process.env.JWT_SECRET)
 res.cookie("user_token", token, {
  httpOnly: true,
  secure: false,
  sameSite: "lax",   // allows cross-origin cookie
  // path: "/"
 });
 res.status(200).json({
  message: "user loggedIn successfully",
  user: {
   _id: user.id,
   email: user.email,
   fullName: user.fullName
  }
 })
}

function logoutUser(req, res) {
 res.clearCookie("user_token");
 res.status(200).json({
  message: "User logged out successfully"
 })

}

//FoodPartner Auth Controller
async function registerFoodPartner(req, res) {
 const { name, email, password, contactNumber } = req.body;

 // Check existing partner
 const isFoodPartnerAlreadyExists = await foodPartnerModel.findOne({ email });
 if (isFoodPartnerAlreadyExists) {
  return res.status(400).json({ message: "Food-Partner already exists" });
 }

 // Hash password
 const hashedPassword = await bcrypt.hash(password, 10);

 const foodPartner = await foodPartnerModel.create({
  name,
  email,
  password: hashedPassword,
  contactNumber,
 });

 // Generate JWT
 const token = jwt.sign({ id: foodPartner._id }, process.env.JWT_SECRET);

 // Set cookie with proper options
 res.cookie("fp_token", token, {
  httpOnly: true,      // JS cannot access cookie
  secure: false,       // true only in production with HTTPS
  sameSite: "lax",     // allows cookie on localhost frontend
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
 });

 res.status(201).json({
  message: "Food-partner registered successfully",
  foodPartner: {
   _id: foodPartner.id,
   email: foodPartner.email,
   name: foodPartner.name,
   contactNumber: foodPartner.contactNumber,
  }
 });
}

async function loginFoodPartner(req, res) {
 const { email, password } = req.body;

 const isFoodPartner = await foodPartnerModel.findOne({ email });
 if (!isFoodPartner) {
  return res.status(400).json({ message: "Invalid email or password" });
 }

 const isPasswordValid = await bcrypt.compare(password, isFoodPartner.password);
 if (!isPasswordValid) {
  return res.status(400).json({ message: "Invalid email or password" });
 }

 const token = jwt.sign({ id: isFoodPartner._id }, process.env.JWT_SECRET);

 //Set login cookie correctly
 res.cookie("fp_token", token, {
  httpOnly: true,
  secure: false,
  sameSite: "lax",
  path: "/",
  maxAge: 7 * 24 * 60 * 60 * 1000,
 });

 res.status(200).json({
  message: "Food-partner logged in successfully",
  foodPartner: {
   _id: isFoodPartner.id,
   email: isFoodPartner.email,
   name: isFoodPartner.name,
  }
 });
}


function logoutFoodPartner(req, res) {
 res.clearCookie("fp_token");
 res.status(200).json({
  message: "Food-partner logged out successfully"
 })

}

module.exports = { registerUser, loginUser, logoutUser, registerFoodPartner, loginFoodPartner, logoutFoodPartner }