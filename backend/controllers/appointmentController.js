const Appointment = require("../models/Appointment");
const AppError = require("../utils/AppError");

// @desc    Create a new appointment
// @route   POST /api/appointment
exports.createAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.create(req.body);
    res.status(201).json({ success: true, data: appointment });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all appointments
// @route   GET /api/appointment
exports.getAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    res.json({ success: true, count: appointments.length, data: appointments });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single appointment by ID
// @route   GET /api/appointment/:id
exports.getAppointmentById = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return next(new AppError("Appointment not found", 404));
    }
    res.json({ success: true, data: appointment });
  } catch (err) {
    next(err);
  }
};

// @desc    Update appointment by ID
// @route   PUT /api/appointment/:id
exports.updateAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!appointment) {
      return next(new AppError("Appointment not found", 404));
    }
    res.json({ success: true, data: appointment });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete appointment by ID
// @route   DELETE /api/appointment/:id
exports.deleteAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) {
      return next(new AppError("Appointment not found", 404));
    }
    res.json({ success: true, message: "Appointment deleted successfully" });
  } catch (err) {
    next(err);
  }
};
