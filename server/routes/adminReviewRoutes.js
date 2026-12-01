const express = require("express");
const router = express.Router();

const {
  getAllReviewsAdmin,
  getReviewByIdAdmin,
} = require("../controllers/adminReviewController");
const asyncHandler = require("../middleware/asyncHandler");

const { deleteReview } = require("../controllers/reviewController");

const { protect, authorize } = require("../middleware/authMiddleware");

router.use(protect, authorize("admin"));

router.get("/", asyncHandler(getAllReviewsAdmin));
router.get("/:id", asyncHandler(getReviewByIdAdmin));
router.delete("/:id", asyncHandler(deleteReview));

module.exports = router;
