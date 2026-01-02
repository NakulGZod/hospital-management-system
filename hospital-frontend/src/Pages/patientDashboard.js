import { useState, useEffect } from "react";
import "./patientDashboard.css";

function PatientDashboard() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [appointments, setAppointments] = useState([]);

  // =========================
  // FETCH APPOINTMENTS (GET)
  // =========================
  const fetchAppointments = async () => {
    try {
      const response = await fetch("http://localhost:5000/appointments");
      const data = await response.json();
      setAppointments(data);
    } catch (error) {
      console.error("Error fetching appointments:", error);
    }
  };

  // fetch appointments when dashboard loads
  useEffect(() => {
    fetchAppointments();
  }, []);

  // =========================
  // BOOK APPOINTMENT (POST)
  // =========================
  const bookAppointment = async (e) => {
    e.preventDefault();

    const appointmentData = {
      patientName: "Demo Patient", // temporary
      date,
      time,
      reason,
    };

    try {
      const response = await fetch("http://localhost:5000/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(appointmentData),
      });

      if (!response.ok) {
        throw new Error("Failed to book appointment");
      }

      const data = await response.json();
      alert(data.message);

      // refresh list after booking
      fetchAppointments();

      // clear form
      setDate("");
      setTime("");
      setReason("");
    } catch (error) {
      console.error("Error booking appointment:", error);
    }
  };

  return (
    <div className="patient-dashboard">
      {/* Header */}
      <div className="patient-header">
        <h2>Patient Dashboard</h2>
        <p>Manage your hospital appointments</p>
      </div>

      {/* Main Grid */}
      <div className="dashboard-grid">
        {/* Book Appointment */}
        <div className="card">
          <h3>📅 Book Appointment</h3>

          <form onSubmit={bookAppointment}>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Reason for visit"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
            />

            <button type="submit">Book Appointment</button>
          </form>
        </div>

        {/* Appointment List */}
        <div className="card">
          <h3>🗂 My Appointments</h3>

          {appointments.length === 0 && (
            <p>No appointments booked yet.</p>
          )}

          {appointments.map((appt) => (
            <div key={appt.id} className="appointment-card">
              <p><b>Date:</b> {appt.date}</p>
              <p><b>Time:</b> {appt.time}</p>
              <p><b>Reason:</b> {appt.reason}</p>
              <span>Status: {appt.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PatientDashboard;
