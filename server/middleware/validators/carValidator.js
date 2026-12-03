const { body } = require("express-validator");

const createCarValidator = [
  body("brand").trim().notEmpty().withMessage("Brand is required"),

  body("model").trim().notEmpty().withMessage("Model is required"),

  body("year")
    .notEmpty()
    .withMessage("Year is required")
    .isInt({ min: 1900, max: new Date().getFullYear() + 1 })
    .withMessage("Please provide a valid manufacturing year")
    .toInt(),

  body("pricePerDay")
    .notEmpty()
    .withMessage("Price per day is required")
    .isFloat({ min: 0 })
    .withMessage("Price per day must be a positive number")
    .toFloat(),

  body("transmission")
    .notEmpty()
    .withMessage("Transmission is required")
    .isIn(["Manual", "Automatic"])
    .withMessage("Invalid transmission"),

  body("fuelType")
    .notEmpty()
    .withMessage("Fuel type is required")
    .isIn(["Petrol", "Diesel", "Electric", "Hybrid"])
    .withMessage("Invalid fuel type"),
];

const updateCarValidator = [
  body("brand")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Brand cannot be empty"),

  body("model")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Model cannot be empty"),

  body("year")
    .optional()
    .isInt({ min: 1900, max: new Date().getFullYear() + 1 })
    .withMessage("Please provide a valid manufacturing year")
    .toInt(),

  body("fuelType")
    .optional()
    .isIn(["petrol", "diesel", "electric", "hybrid"])
    .withMessage("Invalid fuel type"),

  body("transmission")
    .optional()
    .isIn(["manual", "automatic"])
    .withMessage("Invalid transmission"),

  body("pricePerDay")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Price per day must be a positive number")
    .toFloat(),
];

module.exports = {
  createCarValidator,
  updateCarValidator,
};
