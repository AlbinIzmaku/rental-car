const mongoose = require("mongoose");
const User = require("../models/User");
const Car = require("../models/Car");
const { AppError } = require("../middleware/errorMiddleware");

const addFavorite = async (req, res) => {
  const { carId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(carId)) {
    throw new AppError("Invalid car ID", 400);
  }

  const car = await Car.findById(carId);

  if (!car) {
    throw new AppError("Car not found", 404);
  }

  const user = await User.findByIdAndUpdate(
    req.user._id,
    {
      $addToSet: { favorites: carId },
    },
    { new: true },
  ).populate("favorites");

  res.status(200).json({
    success: true,
    message: "Car added to favorites",
    data: user.favorites,
  });
};

const getFavorites = async (req, res) => {
  const user = await User.findById(req.user._id).populate("favorites");

  res.status(200).json({
    success: true,
    results: user.favorites.length,
    data: user.favorites,
  });
};

const removeFavorites = async (req, res) => {
  const { carId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(carId)) {
    throw new AppError("Invalid car ID", 400);
  }

  const car = await Car.findById(carId);

  if (!car) {
    throw new AppError("Car not found", 404);
  }
  const user = await User.findByIdAndUpdate(
    req.user._id,
    {
      $pull: { favorites: carId },
    },
    { new: true },
  ).populate("favorites");

  res.status(200).json({
    success: true,
    message: "Car removed from favorites",
    data: user.favorites,
  });
};
module.exports = { addFavorite, getFavorites, removeFavorites };
