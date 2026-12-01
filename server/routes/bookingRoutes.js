const express = require("express");

const router = express.Router();

const {
  createBooking,
  getMyBookings,
  getAllBookings,
  cancelBooking,
  updateBookingStatus,
} = require("../controllers/bookingController");
const asyncHandler = require("../middleware/asyncHandler");

const { protect, authorize } = require("../middleware/authMiddleware");

router.post("/", protect, asyncHandler(createBooking));
router.get("/my-bookings", protect, asyncHandler(getMyBookings));
router.get("/", protect, authorize("admin"), asyncHandler(getAllBookings));
router.put("/:id/cancel", protect, asyncHandler(cancelBooking));
router.put(
  "/:id/status",
  protect,
  authorize("admin"),
  asyncHandler(updateBookingStatus),
);

module.exports = router;
