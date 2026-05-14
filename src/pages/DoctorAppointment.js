import React, { useState } from "react";
import axios from "axios";

const DoctorAppointment = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    date: "",
    message: "",
  });
  const [statusMessage, setStatusMessage] = useState(null);
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage(null);
    try {
      await axios.post(
        "http://localhost:5000/api/appointment",
        formData
      );
      setStatusMessage("Appointment booked successfully!");
      setIsError(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        department: "",
        date: "",
        message: "",
      });
      setTimeout(() => setStatusMessage(null), 3000);
    } catch (err) {
      console.error(err);
      setStatusMessage("Failed to book appointment");
      setIsError(true);
      setTimeout(() => setStatusMessage(null), 3000);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Book a Doctor Appointment</h2>
      
      {statusMessage && (
        <div className={`alert ${isError ? 'alert-danger' : 'alert-success'} text-center mx-auto`} style={{maxWidth: '600px'}}>
          {statusMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="border p-4 rounded shadow-sm bg-light mx-auto" style={{maxWidth: '600px'}}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Phone</label>
          <input
            type="tel"
            className="form-control"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Department</label>
          <select
            className="form-select"
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          >
            <option value="">Select Department</option>
            <option value="Cardiology">Cardiology</option>
            <option value="Dermatology">Dermatology</option>
            <option value="Neurology">Neurology</option>
            <option value="Pediatrics">Pediatrics</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Date</label>
          <input
            type="date"
            className="form-control"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Message (Optional)</label>
          <textarea
            className="form-control"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="3"
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Book Appointment
        </button>
      </form>
    </div>
  );
};

export default DoctorAppointment;
