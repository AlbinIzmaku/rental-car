const express = require("express");
const router = express.Router();

const {
  getAllCarsAdmin,
  getCarByIdAdmin,
  deleteCarAdmin,
} = require("../controllers/adminCarController");
const asyncHandler = require("../middleware/asyncHandler");

const { createCar, updateCar } = require("../controllers/carController");

const { protect, authorize } = require("../middleware/authMiddleware");

router.use(protect, authorize("admin"));

router.get("/", asyncHandler(getAllCarsAdmin));
router.get("/:id", asyncHandler(getCarByIdAdmin));
router.post("/", asyncHandler(createCar));
router.put("/:id", asyncHandler(updateCar));
router.delete("/:id", asyncHandler(deleteCarAdmin));

module.exports = router;
