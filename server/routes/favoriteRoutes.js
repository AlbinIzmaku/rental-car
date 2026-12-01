const express = require("express");

const router = express.Router();

const {
  addFavorite,
  getFavorites,
  removeFavorites,
} = require("../controllers/favoriteController");
const asyncHandler = require("../middleware/asyncHandler");

const { protect } = require("../middleware/authMiddleware");

router.post("/:carId", protect, asyncHandler(addFavorite));
router.get("/", protect, asyncHandler(getFavorites));
router.put("/:carId", protect, asyncHandler(removeFavorites));

module.exports = router;
