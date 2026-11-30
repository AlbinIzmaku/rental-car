const Car = require("../models/Car");
const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");
const mongoose = require("mongoose");
const { AppError } = require("../middleware/errorMiddleware");

const getAllCars = async (req, res) => {
  const {
    search,
    fuelType,
    transmission,
    minPrice,
    maxPrice,
    sortBy,
    order,
    page = 1,
    limit = 10,
  } = req.query;

  let query = {};
  let sortOptions = {};

  const currentPage = Number(page);
  const pageSize = Number(limit);

  if (
    !Number.isInteger(currentPage) ||
    !Number.isInteger(pageSize) ||
    currentPage < 1 ||
    pageSize < 1 ||
    pageSize > 100
  ) {
    throw new AppError("Invalid pagination parameters", 400);
  }

  if (sortBy) {
    sortOptions[sortBy] = order === "desc" ? -1 : 1;
  }

  if (search) {
    query.$or = [
      { brand: { $regex: search, $options: "i" } },
      { model: { $regex: search, $options: "i" } },
    ];
  }

  if (fuelType) {
    query.fuelType = fuelType;
  }

  if (transmission) {
    query.transmission = transmission;
  }

  if (minPrice || maxPrice) {
    query.pricePerDay = {};

    if (minPrice) {
      query.pricePerDay.$gte = Number(minPrice);
    }

    if (maxPrice) {
      query.pricePerDay.$lte = Number(maxPrice);
    }
  }

  const skip = (currentPage - 1) * pageSize;

  const totalCars = await Car.countDocuments(query);

  const cars = await Car.find(query)
    .sort(sortOptions)
    .skip(skip)
    .limit(pageSize);

  const totalPages = Math.ceil(totalCars / pageSize);

  res.status(200).json({
    success: true,
    pagination: {
      totalCars,
      totalPages,
      currentPage,
      pageSize,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1,
    },
    results: cars.length,
    data: cars,
  });
};

const getCarById = async (req, res) => {
  const { id } = req.params;

  const car = await Car.findById(id);

  if (!car) {
    throw new AppError("Car not found", 404);
  }

  return res.status(200).json({
    success: true,
    data: car,
  });
};

const createCar = async (req, res) => {
  const car = await Car.create(req.body);

  res.status(201).json({
    success: true,
    message: "Car created successfully",
    data: car,
  });
};

const updateCar = async (req, res) => {
  const { id } = req.params;

  const updatedCar = await Car.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: "Car updated successfully",
    data: updatedCar,
  });
};

const deleteCar = async (req, res) => {
  const { id } = req.params;

  const deletedCar = await Car.findByIdAndDelete(id);

  if (!deletedCar) {
    throw new AppError("Car not found", 404);
  }

  res.status(200).json({
    success: true,
    message: "Car deleted successfully",
  });
};

const uploadCarImages = async (req, res) => {
  const { id } = req.params;

  const car = await Car.findById(id);

  if (!car) {
    throw new AppError("Car not found", 404);
  }

  if (!req.files || req.files.length === 0) {
    throw new AppError("Please upload at least one image", 400);
  }

  const uploadToCloudinary = (file) => {
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: "car-rental/cars",
          resource_type: "image",
        },
        (error, result) => {
          if (error) return reject(error);

          resolve({
            url: result.secure_url,
            public_id: result.public_id,
          });
        },
      );

      streamifier.createReadStream(file.buffer).pipe(stream);
    });
  };

  const uploadedImages = await Promise.all(req.files.map(uploadToCloudinary));

  const hasPrimaryImage = car.images.some((image) => image.isPrimary);

  uploadedImages.forEach((image, index) => {
    image.isPrimary = !hasPrimaryImage && index === 0;
  });

  car.images.push(...uploadedImages);

  await car.save();

  res.status(200).json({
    success: true,
    message: "Images uploaded successfully",
    data: car,
  });
};

const deleteCarImage = async (req, res) => {
  const { id } = req.params;
  const { public_id } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid car ID", 400);
  }

  if (!public_id) {
    throw new AppError("Please provide public id", 400);
  }

  const car = await Car.findById(id);

  if (!car) {
    throw new AppError("Car not found", 404);
  }

  const imageExists = car.images.some((image) => image.public_id === public_id);

  if (!imageExists) {
    throw new AppError("Image not found for this car", 404);
  }

  const result = await cloudinary.uploader.destroy(public_id, {
    resource_type: "image",
  });

  //again to look
  if (!["ok", "not found"].includes(result.result)) {
    return res.status(502).json({
      success: false,
      message: "Could not delete image from Cloudinary",
    });
  }

  car.images = car.images.filter((image) => image.public_id !== public_id);

  await car.save();

  res.status(200).json({
    success: true,
    message: "Car image deleted successfully",
    data: car,
  });
};

const setPrimaryImage = async (req, res) => {
  const { id, imageId } = req.params;

  if (
    !mongoose.Types.ObjectId.isValid(id) ||
    !mongoose.Types.ObjectId.isValid(imageId)
  ) {
    throw new AppError("Invalid car or image IDs", 400);
  }

  const car = await Car.findById(id);

  if (!car) {
    throw new AppError("Car not found", 404);
  }

  const selectedImage = car.images.id(imageId);

  if (!selectedImage) {
    throw new AppError("Image not found", 404);
  }

  car.images.forEach((image) => {
    image.isPrimary = false;
  });

  selectedImage.isPrimary = true;

  await car.save();

  res.status(200).json({
    success: true,
    message: "Primary image updated successfully",
    data: car,
  });
};

module.exports = {
  getAllCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  uploadCarImages,
  deleteCarImage,
  setPrimaryImage,
};
