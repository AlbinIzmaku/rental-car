const mongoose = require("mongoose");

const Review = require("../models/Review");
const Booking = require("../models/Booking");
const Car = require("../models/Car");
const { AppError } = require("../middleware/errorMiddleware");

const createReview = async (req, res) => {
  const { bookingId, rating, comment } = req.body;

  if (!bookingId || rating === undefined || !comment) {
    throw new AppError("Please provide bookingId, rating and comment", 400);
  }

  if (!mongoose.Types.ObjectId.isValid(bookingId)) {
    throw new AppError("Invalid booking ID", 400);
  }

  if (
    !Number.isInteger(Number(rating)) ||
    Number(rating) < 1 ||
    Number(rating) > 5
  ) {
    throw new AppError("Rating myst be an integer between 1 and 5", 400);
  }

  const booking = await Booking.findById(bookingId);

  if (!booking) {
    throw new AppError("Booking not found", 404);
  }

  if (booking.user.toString() !== req.user._id.toString()) {
    throw new AppError("You cannot review another user's booking", 403);
  }

  if (booking.status !== "completed") {
    throw new AppError("You can only review completed bookings", 400);
  }

  const existingReview = await Review.findOne({
    booking: bookingId,
  });

  if (existingReview) {
    throw new AppError("You have already review this booking", 409);
  }

  const car = await Car.findById(booking.car);

  if (!car) {
    throw new AppError("Car not found", 404);
  }

  const review = await Review.create({
    user: req.user._id,
    car: booking.car,
    booking: bookingId,
    rating: Number(rating),
    comment,
  });

  res.status(201).json({
    success: true,
    message: "Review created successfully",
    data: review,
  });
};

const getCarReviews = async (req, res) => {
  const { carId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(carId)) {
    throw new AppError("Invalid car ID", 400);
  }

  const car = await Car.findById(carId);

  if (!car) {
    throw new AppError("Car not found", 404);
  }

  const reviews = await Review.find({ car: carId })
    .populate("user", "name")
    .sort({ createdAt: -1 });

  const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);

  const averageRating =
    reviews.length > 0 ? Number((totalRating / reviews.length).toFixed(1)) : 0;

  res.status(200).json({
    success: true,
    results: reviews.length,
    averageRating,
    data: reviews,
  });
};

const getMyReviews = async (req, res) => {
  const reviews = await Review.find({
    user: req.user._id,
  })
    .populate("car")
    .populate("booking")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    results: reviews.length,
    data: reviews,
  });
};

const deleteReview = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid review ID", 400);
  }

  const review = await Review.findById(id);

  if (!review) {
    throw new AppError("Review not found", 404);
  }

  const isOwner = review.user.toString() === req.user._id.toString();

  const isAdmin = req.user.role === "admin";

  if (!isOwner && !isAdmin) {
    throw new AppError("You cannot delete this review", 403);
  }

  await review.deleteOne();

  res.status(200).json({
    success: true,
    message: "Review deleted successfully",
  });
};

module.exports = { createReview, getCarReviews, getMyReviews, deleteReview };
