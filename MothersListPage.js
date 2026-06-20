import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motherService } from "../../service/motherService";
import background1 from "../../Photos/barbur bk.jpeg";

function MothersListPage() {

  const navigate = useNavigate();
  console.log("MothersListPage loaded");
  const [mothers, setMothers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);

        const data = await motherService.getAllMothers();
        setMothers(data);

      } catch (err) {
        console.error("Error loading mothers:", err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const filtered = mothers.filter(m =>
    m.full_name?.includes(search) ||
    m.id_number?.includes(search)
  );

  return (
    <div
      className="dashboard-container-nurse"
      style={{ backgroundImage: `url(${background1})` }}
    >
<div className="page-header">
  <button className="secondary" onClick={() => navigate("/nurse")}>
    ⬅ חזרה
  </button>

  <h2 className="dashboard-title">👩 רשימת אמהות</h2>

  <input
    className="search-input"
    placeholder="חיפוש..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>

      {/* 🔥 LOADING */}
      {loading && <p>טוען נתונים...</p>}

      {!loading && filtered.map(m => (
        <div key={m.id} className="card">

          <p>👩 {m.full_name}</p>
          <p>🆔 {m.id_number}</p>

          <button
            onClick={() => navigate(`/nurse/mother/${m.id}`)}
          >
            כניסה לתיק
          </button>

        </div>
      ))}

    </div>
  );
}

export default MothersListPage;