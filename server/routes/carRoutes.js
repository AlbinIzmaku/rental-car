const express = require("express");

const router = express.Router();

const {
  getCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  getAllCars,
  uploadCarImages,
  deleteCarImage,
  setPrimaryImage,
} = require("../controllers/carController");
const {
  createCarValidator,
  updateCarValidator,
} = require("../middleware/validators/carValidator");
const validate = require("../middleware/validate");
const asyncHandler = require("../middleware/asyncHandler");

const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.get("/", asyncHandler(getAllCars));
router.get("/:id", asyncHandler(getCarById));
router.post(
  "/",
  protect,
  authorize("admin"),
  createCarValidator,
  validate,
  asyncHandler(createCar),
);
router.put(
  "/:id",
  protect,
  authorize("admin"),
  updateCarValidator,
  validate,
  asyncHandler(updateCar),
);
router.delete("/:id", protect, authorize("admin"), asyncHandler(deleteCar));
router.post(
  "/:id/images",
  protect,
  authorize("admin"),
  upload.array("images", 10),
  asyncHandler(uploadCarImages),
);
router.delete(
  "/:id/images",
  protect,
  authorize("admin"),
  asyncHandler(deleteCarImage),
);
router.put(
  "/:id/images/:imageId/primary",
  protect,
  authorize("admin"),
  asyncHandler(setPrimaryImage),
);

module.exports = router;
