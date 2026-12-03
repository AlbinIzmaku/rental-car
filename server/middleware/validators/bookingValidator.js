const { body } = require("express-validator");

const createBookingValidator = [
  body("carId")
    .notEmpty()
    .withMessage("Car ID is required")
    .isMongoId()
    .withMessage("Invalid car ID"),

  body("startDate")
    .notEmpty()
    .withMessage("Start date is required")
    .isISO8601()
    .withMessage("Start date must be a valid date")
    .toDate(),

  body("endDate")
    .notEmpty()
    .withMessage("End date is required")
    .isISO8601()
    .withMessage("End date must be a valid date")
    .toDate(),

  body("endDate").custom((endDate, { req }) => {
    if (!req.body.startDate || !endDate) {
      return true;
    }

    const start = new Date(req.body.startDate);
    const end = new Date(endDate);

    if (end <= start) {
      throw new Error("End date must be after start date");
    }

    return true;
  }),
];

module.exports = {
  createBookingValidator,
};
