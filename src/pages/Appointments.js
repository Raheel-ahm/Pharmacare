import React, { useEffect, useState } from 'react';
import axios from 'axios';

const statusBadge = (status) => {
  const map = {
    pending: 'badge bg-warning text-dark',
    confirmed: 'badge bg-success',
    completed: 'badge bg-primary',
    cancelled: 'badge bg-secondary',
  };
  return map[status] || 'badge bg-light text-dark';
};

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch appointments from backend
    const fetchAppointments = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/appointment'); // ✅ backend URL
        // Map backend data to match your table
        const formatted = res.data.map(appt => ({
          _id: appt._id,
          patientName: appt.name,      // map 'name' from backend
          department: appt.department,
          date: appt.date,
          status: 'pending',           // default status if not stored
          message: appt.message
        }));
        setAppointments(formatted);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch appointments');
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  return (
    <div className="page-shell section-space">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
          <div>
            <p className="section-kicker mb-1">YOUR APPOINTMENTS</p>
            <h2 className="fw-bold text-dark mb-0">Booked consultations</h2>
            <p className="text-muted small mb-0">Track status and details of your doctor visits.</p>
          </div>
          <a href="/doctor-appointment" className="btn btn-primary rounded-pill">
            <i className="bi bi-plus-circle me-2"></i> Book new appointment
          </a>
        </div>

        <div className="glass-card">
          {loading && <p className="text-muted mb-0">Loading appointments...</p>}
          {error && <p className="text-danger mb-0">{error}</p>}

          {!loading && appointments.length === 0 && (
            <div className="empty-state text-center">
              <div className="icon-circle-lg bg-soft-blue text-primary mb-3">
                <i className="bi bi-calendar-x fs-2"></i>
              </div>
              <h6 className="fw-bold text-dark mb-1">No appointments yet</h6>
              <p className="text-muted mb-3">Book a doctor to see your upcoming visits here.</p>
              <a href="/doctor-appointment" className="btn btn-primary rounded-pill px-4">
                Book now
              </a>
            </div>
          )}

          {!loading && appointments.length > 0 && (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Department</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((appt) => (
                    <tr key={appt._id}>
                      <td className="fw-semibold">{appt.patientName}</td>
                      <td>{appt.department}</td>
                      <td>{new Date(appt.date).toLocaleString()}</td>
                      <td><span className={statusBadge(appt.status)}>{appt.status}</span></td>
                      <td className="text-muted small">{appt.message || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Appointments;
