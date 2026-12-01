const express = require("express");
const router = express.Router();

const {
  getDashboardStats,
  getAllUsers,
  getUserById,
  updateUserStatus,
} = require("../controllers/adminController");
const asyncHandler = require("../middleware/asyncHandler");
const { protect, authorize } = require("../middleware/authMiddleware");

router.get(
  "/stats",
  protect,
  authorize("admin"),
  asyncHandler(getDashboardStats),
);
router.get("/users", protect, authorize("admin"), asyncHandler(getAllUsers));
router.get(
  "/users/:id",
  protect,
  authorize("admin"),
  asyncHandler(getUserById),
);
router.patch(
  "/users/:id/status",
  protect,
  authorize("admin"),
  asyncHandler(updateUserStatus),
);

module.exports = router;
