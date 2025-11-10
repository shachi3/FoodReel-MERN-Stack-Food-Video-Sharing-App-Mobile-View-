const foodModel = require('../models/food.model');
const { v4: uuid } = require('uuid')
const storageService = require('../services/storage.service');
const likeModel = require('../models/likes.models');
const saveModel = require('../models/save.model')

async function createFood(req, res) {
 try {
  // 🛑 Check if food partner exists (auth middleware must set this)
  if (!req.foodPartner) {
   return res.status(401).json({
    message: "Unauthorized! Food partner not found. Login again."
   });
  }

  console.log("✅ Food Partner:", req.foodPartner);
  console.log("📂 File Uploaded:", req.file);
  console.log("📦 Request Body:", req.body);

  // ✅ Upload video to storage bucket
  const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid());

  // ✅ Create food item in DB
  const foodItem = await foodModel.create({
   name: req.body.name,
   description: req.body.description,
   video: fileUploadResult.url,
   foodPartner: req.foodPartner._id, // ✅ Safe access now
  });

  console.log("✅ Food Item created:", foodItem);

  return res.status(201).json({
   message: "Food item created successfully",
   food: foodItem,
  });

 } catch (error) {
  console.error("❌ Error creating food item:", error);
  return res.status(500).json({ message: "Internal server error", error });
 }
}

async function getFoodItems(req, res) {
 const userId = req.user?._id;

 const foodItems = await foodModel.find({}).lean();

 if (userId) {
  for (let item of foodItems) {
   const liked = await likeModel.findOne({ user: userId, food: item._id });
   item.liked = !!liked;
  }
 }

 res.status(200).json({
  message: "Food Items fetched successfully",
  foodItems,
 });
}

async function likeFood(req, res) {
 try {
  const { foodId } = req.body;
  const user = req.user;

  // Check if already liked
  const isAlreadyLiked = await likeModel.findOne({
   user: user._id,
   food: foodId
  });

  if (isAlreadyLiked) {
   // Unlike
   await likeModel.deleteOne({
    user: user._id,
    food: foodId
   });

   const updatedFood = await foodModel.findByIdAndUpdate(
    foodId,
    { $inc: { likeCount: -1 } },
    { new: true }
   );

   return res.status(200).json({
    liked: false,
    likeCount: updatedFood.likeCount
   });
  }

  // Like
  await likeModel.create({
   user: user._id,
   food: foodId
  });

  const updatedFood = await foodModel.findByIdAndUpdate(
   foodId,
   { $inc: { likeCount: 1 } },
   { new: true }
  );

  return res.status(201).json({
   liked: true,
   likeCount: updatedFood.likeCount
  });

 } catch (error) {
  console.error("Like Error:", error);
  res.status(500).json({ message: "Internal Server Error" });
 }
}


async function saveFood(req, res) {
 try {
  const { foodId } = req.body;
  const user = req.user;

  const isAlreadySaved = await saveModel.findOne({
   user: user._id,
   food: foodId
  });

  if (isAlreadySaved) {
   await saveModel.deleteOne({
    user: user._id,
    food: foodId
   });
   return res.status(200).json({
    message: "Food Unsaved Successfully",
    saved: false
   });
  }

  await saveModel.create({
   user: user._id,
   food: foodId
  });

  return res.status(201).json({
   message: "Food Saved Successfully",
   saved: true
  });
 } catch (error) {
  console.error("❌ Error saving food:", error);
  return res.status(500).json({ message: "Internal server error" });
 }
}

async function getSavedFoods(req, res) {
 try {
  const userId = req.user._id;

  const savedItems = await saveModel
   .find({ user: userId })
   .populate("food");

  const savedFoods = savedItems.map((item) => item.food);

  res.status(200).json({
   message: "Saved items fetched successfully",
   savedItems: savedFoods,
  });
 } catch (error) {
  console.error("❌ Error fetching saved foods:", error);
  res.status(500).json({ message: "Internal server error" });
 }
}


// for more standard code soon can add dao file and validators like express validator
module.exports = {
 createFood,
 getFoodItems,
 likeFood,
 saveFood,
 getSavedFoods
}