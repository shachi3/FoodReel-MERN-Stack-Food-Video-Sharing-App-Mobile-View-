const express = require('express');
const authMiddleware = require('../middlewares/auth.middleware')
const foodController = require("../controllers/food.controller")
const multer = require('multer');
const router = express.Router();

const upload = multer({
 storage: multer.memoryStorage(),
})
// POST /api/food/ [protected]
router.post('/', authMiddleware.authFoodPartnerMiddleware, upload.single("video"), foodController.createFood)

//GET /api/food/ [protected]
router.get("/", authMiddleware.authUserMiddleware, foodController.getFoodItems);

router.post('/like', authMiddleware.authUserMiddleware, foodController.likeFood);

router.post('/save', authMiddleware.authUserMiddleware, foodController.saveFood);

// ✅ Get All Saved Foods
router.get('/saved', authMiddleware.authUserMiddleware, foodController.getSavedFoods);


module.exports = router;

