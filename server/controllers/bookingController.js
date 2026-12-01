const Booking = require("../models/Booking");
const Car = require("../models/Car");
const mongoose = require("mongoose");
const { AppError } = require("../middleware/errorMiddleware");

const createBooking = async (req, res) => {
  const { carId, startDate, endDate } = req.body;

  if (!carId || !startDate || !endDate) {
    throw new AppError("Please provide carId, startDate and endDate", 400);
  }

  const car = await Car.findById(carId);

  if (!car) {
    throw new AppError("Car not found", 404);
  }

  const start = new Date(startDate);
  const end = new Date(endDate);

  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime()) ||
    end <= start
  ) {
    throw new AppError("Invalid rental dates", 400);
  }

  const existingBooking = await Booking.findOne({
    car: carId,
    status: { $in: ["pending", "confirmed"] },
    startDate: { $lt: end },
    endDate: { $gt: start },
  });

  if (existingBooking) {
    throw new AppError("Car is already booked for these dates", 409);
  }

  const millisecondsPerDay = 1000 * 60 * 60 * 24;

  const rentalDays = Math.ceil((end - start) / millisecondsPerDay);

  const totalPrice = rentalDays * car.pricePerDay;

  const booking = await Booking.create({
    user: req.user._id,
    car: carId,
    startDate: start,
    endDate: end,
    totalPrice,
  });

  res.status(201).json({
    success: true,
    message: "Booking created successfully",
    data: booking,
  });
};

const getMyBookings = async (req, res) => {
  const bookings = await Booking.find({
    user: req.user._id,
  })
    .populate("car")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    results: bookings.length,
    data: bookings,
  });
};

const getAllBookings = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  if (
    !Number.isInteger(page) ||
    !Number.isInteger(limit) ||
    page < 1 ||
    limit < 1 ||
    limit > 100
  ) {
    throw new AppError("Invalid pagination parameters", 400);
  }

  const skip = (page - 1) * limit;

  const bookings = await Booking.find()
    .populate("user", "name email")
    .populate("car")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const totalBookings = await Booking.countDocuments();

  const totalPages = Math.ceil(totalBookings / limit);

  res.status(200).json({
    success: true,
    pagination: {
      totalBookings,
      totalPages,
      currentPage: page,
      pageSize: limit,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
    results: bookings.length,
    data: bookings,
  });
};

const cancelBooking = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid booking ID", 400);
  }

  const booking = await Booking.findById(id);

  if (!booking) {
    throw new AppError("Booking not found", 404);
  }

  const isOwner = booking.user.toString() === req.user._id.toString();

  const isAdmin = req.user.role === "admin";

  if (!isOwner && !isAdmin) {
    throw new AppError("You are not allowed to cancel this booking", 403);
  }

  if (!["pending", "confirmed"].includes(booking.status)) {
    throw new AppError(`Cannot cancel a ${booking.status} booking`, 400);
  }

  booking.status = "cancelled";

  await booking.save();

  res.status(200).json({
    success: true,
    message: "Booking cancelled successfully",
    data: booking,
  });
};

const updateBookingStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid booking ID", 400);
  }

  const allowedStatus = ["confirmed", "cancelled", "completed"];

  if (!allowedStatus.includes(status)) {
    throw new AppError("Invalid booking status", 400);
  }

  const booking = await Booking.findById(id);

  if (!booking) {
    throw new AppError("Booking not found", 404);
  }

  const allowedTransitions = {
    pending: ["confirmed", "cancelled"],
    confirmed: ["completed", "cancelled"],
    cancelled: [],
    completed: [],
  };

  if (!allowedTransitions[booking.status].includes(status)) {
    throw new AppError(
      `Cannot change booking status from ${booking.status} to ${status}`,
      400,
    );
  }

  booking.status = status;

  await booking.save();

  res.status(200).json({
    success: true,
    message: "Booking status updated successfully",
    data: booking,
  });
};

module.exports = {
  createBooking,
  getMyBookings,
  getAllBookings,
  cancelBooking,
  updateBookingStatus,
};
