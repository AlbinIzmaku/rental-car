const express = require("express");

const router = express.Router();

const {
  register,
  login,
  getMe,
  updateMe,
  changePassword,
} = require("../controllers/authController");
const validate = require("../middleware/validate");
const {
  registerValidator,
  loginValidator,
} = require("../middleware/validators/authValidator");
const asyncHandler = require("../middleware/asyncHandler");
const { protect } = require("../middleware/authMiddleware");
const { authLimiter } = require("../middleware/rateLimitMiddleware");

router.post(
  "/register",
  authLimiter,
  registerValidator,
  validate,
  asyncHandler(register),
);
router.post(
  "/login",
  authLimiter,
  loginValidator,
  validate,
  asyncHandler(login),
);
router.get("/me", protect, asyncHandler(getMe));
router.put("/me", protect, asyncHandler(updateMe));
router.put("/change-password", protect, asyncHandler(changePassword));

module.exports = router;
