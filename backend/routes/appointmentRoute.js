const express = require("express");
const router = express.Router();
const {
  createAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointment,
  deleteAppointment,
} = require("../controllers/appointmentController");
const {
  validateCreateAppointment,
  validateUpdateAppointment,
} = require("../validators/appointmentValidator");

// POST   /api/appointment       → Create appointment
router.post("/", validateCreateAppointment, createAppointment);

// GET    /api/appointment       → Get all appointments
router.get("/", getAppointments);

// GET    /api/appointment/:id   → Get single appointment
router.get("/:id", getAppointmentById);

// PUT    /api/appointment/:id   → Update appointment
router.put("/:id", validateUpdateAppointment, updateAppointment);

// DELETE /api/appointment/:id   → Delete appointment
router.delete("/:id", deleteAppointment);

module.exports = router;
