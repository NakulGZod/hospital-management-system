const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = 5000;

// middleware
app.use(cors());
app.use(express.json());

// ===============================
// TEST ROUTE
// ===============================
app.get("/", (req, res) => {
  res.send("Hospital Backend is running");
});

// ===============================
// PATIENT LOGIN (PLAIN TEXT)
// ===============================
app.post("/patient/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required",
    });
  }

  const sql = "SELECT * FROM patients WHERE email = ? AND password = ?";

  db.query(sql, [email, password], (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Database error" });
    }

    if (results.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const patient = results[0];

    res.json({
      message: "Login successful",
      patient: {
        id: patient.id,
        name: patient.name,
        email: patient.email,
      },
    });
  });
});

// ===============================
// DOCTOR LOGIN (PLAIN TEXT)
// ===============================
app.post("/doctor/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required",
    });
  }

  const sql = "SELECT * FROM doctors WHERE email = ? AND password = ?";

  db.query(sql, [email, password], (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Database error" });
    }

    if (results.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const doctor = results[0];

    res.json({
      message: "Login successful",
      doctor: {
        id: doctor.id,
        name: doctor.name,
        email: doctor.email,
        specialization: doctor.specialization,
      },
    });
  });
});

// ===============================
// CREATE APPOINTMENT (PATIENT)
// ===============================
app.post("/appointments", (req, res) => {
  const { patientName, date, time, reason } = req.body;

  const sql = `
    INSERT INTO appointments (id, patient_name, date, time, reason, status)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  const values = [
    Date.now(),
    patientName,
    date,
    time,
    reason,
    "Pending",
  ];

  db.query(sql, values, (err) => {
    if (err) {
      return res.status(500).json({ message: "Database error" });
    }

    res.status(201).json({
      message: "Appointment booked successfully",
    });
  });
});

// ===============================
// GET ALL APPOINTMENTS
// ===============================
app.get("/appointments", (req, res) => {
  const sql = "SELECT * FROM appointments";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Database error" });
    }

    res.json(results);
  });
});

// ===============================
// UPDATE APPOINTMENT STATUS
// ===============================
app.put("/appointments/:id", (req, res) => {
  const { status } = req.body;
  const id = req.params.id;

  const sql = "UPDATE appointments SET status = ? WHERE id = ?";

  db.query(sql, [status, id], (err) => {
    if (err) {
      return res.status(500).json({ message: "Database error" });
    }

    res.json({ message: "Status updated successfully" });
  });
});

// ===============================
// START SERVER
// ===============================
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
