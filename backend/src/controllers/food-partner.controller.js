const foodPartnerModel = require('../models/foodPartner.model');
const foodModel = require('../models/food.model');

async function getFoodPartnerById(req, res) {
 const foodPartnerId = req.params.id;
 console.log("Fetching Food Partner ID:", foodPartnerId);

 const foodPartner = await foodPartnerModel.findById(foodPartnerId);
 const foodItemsByFoodPartner = await foodModel.find({ foodPartner: foodPartnerId });

 if (!foodPartner) {
  console.log("Food Partner not found in DB!");
  return res.status(404).json({ message: "Food Partner not found" });
 }

 console.log("✅ Food Partner Found:", foodPartner);
 return res.status(200).json({
  message: "Food Partner fetched successfully",
  foodPartner: {
   ...foodPartner.toObject(),
   foodItems: foodItemsByFoodPartner
  }
 });
}


module.exports = {
 getFoodPartnerById,
};