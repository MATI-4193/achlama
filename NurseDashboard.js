
import { useNavigate } from "react-router-dom";
import background1 from "../../Photos/barbur bk.jpeg";
function NurseDashboard() {

  const navigate = useNavigate();

  return (
    <div
    className="dashboard-container-nurse"
    style={{ backgroundImage: `url(${background1})` }}
  >

      <h2 className="dashboard-title">
        👩‍⚕️ דשבורד אחות
      </h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "30px",
          flexWrap: "wrap"
        }}
      >

        <button
          className="primary"
          onClick={() => navigate("/nurse/mothers")}
        >
          👩 רשימת אמהות
        </button>


      </div>

    </div>
  );
}

export default NurseDashboard;