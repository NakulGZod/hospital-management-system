import { BrowserRouter, Routes, Route } from "react-router-dom";
import PatientLogin from "./Pages/patientLogin";
import DoctorLogin from "./Pages/doctorLogin";
import PatientDashboard from "./Pages/patientDashboard";
import DoctorDashboard from "./Pages/doctordashboard";
import RoleSelection from "./Pages/roleSelection";




function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/patient/login" element={<PatientLogin />} />
        <Route path="/patient/dashboard" element={<PatientDashboard />} />
        <Route path="/doctor/login" element={<DoctorLogin />} />
        <Route path ="/doctor/dashboard" element={<DoctorDashboard />} />
        <Route path="/" element={<RoleSelection />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
