const mongoose = require("mongoose");
const Car = require("../models/Car");
const Booking = require("../models/Booking");
const Review = require("../models/Review");
const cloudinary = require("../config/cloudinary");
const { AppError } = require("../middleware/errorMiddleware");

const getAllCarsAdmin = async (req, res) => {
  const cars = await Car.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    results: cars.length,
    data: cars,
  });
};

const getCarByIdAdmin = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid car ID", 400);
  }

  const car = await Car.findById(id);

  if (!car) {
    throw new AppError("Car not found", 404);
  }

  res.status(200).json({
    success: true,
    data: car,
  });
};

const deleteCarAdmin = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid car ID", 400);
  }

  const car = await Car.findById(id);

  if (!car) {
    throw new AppError("Car not found", 404);
  }

  const [bookingExists, reviewExists] = await Promise.all([
    Booking.exists({ car: id }),
    Review.exists({ car: id }),
  ]);

  if (bookingExists || reviewExists) {
    throw new AppError(
      "Cannot delete this car because it has booking or review history",
      409,
    );
  }

  for (const image of car.images || []) {
    if (image.public_id) {
      await cloudinary.uploader.destroy(image.public_id, {
        resource_type: "image",
      });
    }
  }

  await car.deleteOne();

  res.status(200).json({
    success: true,
    message: "Car deleted successfully",
  });
};

module.exports = { getAllCarsAdmin, getCarByIdAdmin, deleteCarAdmin };
