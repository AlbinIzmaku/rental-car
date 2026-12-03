const express = require("express");

const router = express.Router();

const {
  createReview,
  getCarReviews,
  getMyReviews,
  deleteReview,
} = require("../controllers/reviewController");
const {
  createReviewValidator,
} = require("../middleware/validators/reviewValidator");
const validate = require("../middleware/validate");
const asyncHandler = require("../middleware/asyncHandler");
const { protect } = require("../middleware/authMiddleware");

router.post(
  "/",
  protect,
  createReviewValidator,
  validate,
  asyncHandler(createReview),
);
router.get("/car/:carId", asyncHandler(getCarReviews));
router.get("/my-reviews", protect, asyncHandler(getMyReviews));
router.delete("/:id", protect, asyncHandler(deleteReview));

module.exports = router;
