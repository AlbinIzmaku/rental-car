const express = require("express");
const router = express.Router();

const {
  getAllBookingsAdmin,
  getBookingByIdAdmin,
} = require("../controllers/adminBookingController");
const asyncHandler = require("../middleware/asyncHandler");

const { updateBookingStatus } = require("../controllers/bookingController");

const { protect, authorize } = require("../middleware/authMiddleware");

router.use(protect, authorize("admin"));

router.get("/", asyncHandler(getAllBookingsAdmin));
router.get("/:id", asyncHandler(getBookingByIdAdmin));
router.patch("/:id/status", asyncHandler(updateBookingStatus));

module.exports = router;
