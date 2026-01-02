import { useNavigate } from "react-router-dom";
import "./roleSelection.css";

function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="role-container">
      <h2>Login As</h2>

      <div className="role-buttons">
        <button onClick={() => navigate("/patient/login")}>
          👤 Patient
        </button>

        <button onClick={() => navigate("/doctor/login")}>
          🧑‍⚕️ Doctor
        </button>
      </div>
    </div>
  );
}

export default RoleSelection;
