const User = require("../models/User");
const Car = require("../models/Car");
const Booking = require("../models/Booking");
const mongoose = require("mongoose");
const { AppError } = require("../middleware/errorMiddleware");

const getDashboardStats = async (req, res) => {
  const [
    totalUsers,
    totalCars,
    totalBookings,
    completedBookings,
    totalCompletedBookingValue,
  ] = await Promise.all([
    User.countDocuments(),
    Car.countDocuments(),
    Booking.countDocuments(),
    Booking.countDocuments({ status: "completed" }),

    Booking.aggregate([
      {
        $match: { status: "completed" },
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$totalPrice" },
        },
      },
    ]),
  ]);

  const popularCars = await Booking.aggregate([
    {
      $match: {
        status: { $in: ["confirmed", "completed"] },
      },
    },
    {
      $group: {
        _id: "$car",
        totalBookings: { $sum: 1 },
      },
    },
    {
      $sort: { totalBookings: -1 },
    },
    {
      $limit: 5,
    },
    {
      $lookup: {
        from: "cars",
        localField: "_id",
        foreignField: "_id",
        as: "carDetails",
      },
    },
    {
      $unwind: "$carDetails",
    },
    {
      $project: {
        _id: 0,
        carId: "$carDetails._id",
        brand: "$carDetails.brand",
        model: "$carDetails.model",
        totalBookings: 1,
      },
    },
  ]);

  const monthlyBookings = await Booking.aggregate([
    {
      $group: {
        _id: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" },
        },
        totalBookings: { $sum: 1 },
      },
    },

    {
      $sort: {
        "_id.year": 1,
        "_id.month": 1,
      },
    },

    {
      $project: {
        _id: 0,
        year: "$_id.year",
        month: "$_id.month",
        totalBookings: 1,
      },
    },
  ]);

  const recentBookings = await Booking.find()
    .populate("user", "name email")
    .populate("car", "brand model")
    .sort({ createdAt: -1 })
    .limit(5)
    .select("startDate endDate totalPrice status createdAt");

  res.status(200).json({
    success: true,
    data: {
      totalUsers,
      totalCars,
      totalBookings,
      completedBookings,
      totalCompletedBookingValue: totalCompletedBookingValue[0]?.total || 0,
      popularCars,
      monthlyBookings,
      recentBookings,
    },
  });
};

const getAllUsers = async (req, res) => {
  const { search, role, page = 1, limit = 10 } = req.query;

  const currentPage = Number(page);
  const pageSize = Number(limit);

  if (
    !Number.isInteger(currentPage) ||
    !Number.isInteger(pageSize) ||
    currentPage < 1 ||
    pageSize < 1 ||
    pageSize > 100
  ) {
    throw new AppError("Invalid pagination parameter", 400);
  }

  const query = {};

  if (search) {
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    query.$or = [
      { name: { $regex: escapedSearch, $options: "i" } },
      { email: { $regex: escapedSearch, $options: "i" } },
    ];
  }

  if (role) {
    if (!["user", "admin"].includes(role)) {
      throw new AppError("Invalid role. Use user or admin.");
    }

    query.role = role;
  }

  const skip = (currentPage - 1) * pageSize;

  const [users, totalUsers] = await Promise.all([
    User.find(query)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(pageSize),

    User.countDocuments(query),
  ]);

  res.status(200).json({
    success: true,
    results: users.length,
    pagination: {
      totalUsers,
      currentPage,
      totalPages: Math.ceil(totalUsers / pageSize),
      pageSize,
    },
    data: users,
  });
};

const getUserById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid user ID", 400);
  }

  const user = await User.findById(id).select("-password").lean();

  if (!user) {
    throw new AppError("User not found", 404);
  }

  const bookings = await Booking.find({ user: id })
    .populate("car", "brand model pricePerDay")
    .sort({ createdAt: -1 })
    .lean();

  res.status(200).json({
    success: true,
    data: {
      user,
      totalBookings: bookings.length,
      bookings,
    },
  });
};

const updateUserStatus = async (req, res) => {
  const { id } = req.params;
  const { isActive } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid user ID", 400);
  }

  if (typeof isActive !== "boolean") {
    throw new AppError("isActive must be a boolean", 400);
  }

  const user = await User.findById(id);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  if (!isActive && user._id.toString() === req.user._id.toString()) {
    throw new AppError("You cannot deactiveate your own account", 400);
  }

  if (!isActive && user.role === "admin" && user.isActive !== false) {
    const activeAdmins = await User.countDocuments({
      role: "admin",
      isActive: true,
    });

    if (activeAdmins <= 1) {
      throw new AppError("Cannot deactivate the last active admin", 400);
    }
  }

  user.isActive = isActive;

  await user.save();

  res.status(200).json({
    success: true,
    message: isActive
      ? "User account activated successfully"
      : "User account deactivated successfully",
    data: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
    },
  });
};

module.exports = {
  getDashboardStats,
  getAllUsers,
  getUserById,
  updateUserStatus,
};
