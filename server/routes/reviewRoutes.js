const express = require("express");

const router = express.Router();

const {
  createReview,
  getCarReviews,
  getMyReviews,
  deleteReview,
} = require("../controllers/reviewController");
const asyncHandler = require("../middleware/asyncHandler");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, asyncHandler(createReview));
router.get("/car/:carId", asyncHandler(getCarReviews));
router.get("/my-reviews", protect, asyncHandler(getMyReviews));
router.delete("/:id", protect, asyncHandler(deleteReview));

module.exports = router;
