import { useState, useEffect } from "react";
import "./doctorDashboard.css";

function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);
  
  // fetch appointments from backend
  const fetchAppointments = async () => {
    try {
      const response = await fetch("http://localhost:5000/appointments");
      const data = await response.json();
      setAppointments(data);
    } catch (error) {
      console.error("Error fetching appointments:", error);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // update appointment status
  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:5000/appointments/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update status");
      }

      await response.json();
      fetchAppointments();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  return (
    <div className="doctor-dashboard">
      <div className="doctor-header">
        <h2>Doctor Dashboard</h2>
        <p>Review and manage patient appointment requests</p>
      </div>

      <div className="appointment-list">
        {appointments.length === 0 && (
          <p>No appointment requests available.</p>
        )}

        {appointments.map((appt) => (
          <div key={appt.id} className="doctor-card">
            <p><b>Patient:</b> {appt.patientName}</p>
            <p><b>Date:</b> {appt.date}</p>
            <p><b>Time:</b> {appt.time}</p>
            <p><b>Reason:</b> {appt.reason}</p>

            <p>
              <b>Status:</b>{" "}
              <span className={`status ${appt.status.toLowerCase()}`}>
                {appt.status}
              </span>
            </p>

            {appt.status === "Pending" && (
              <div className="button-group">
                <button
                  className="accept-btn"
                  onClick={() => updateStatus(appt.id, "Accepted")}
                >
                  Accept
                </button>

                <button
                  className="reject-btn"
                  onClick={() => updateStatus(appt.id, "Rejected")}
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default DoctorDashboard;
