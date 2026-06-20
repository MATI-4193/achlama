import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { motherService } from "../../service/motherService";

import BabyCard from "../../components/BabyCard";
import FeedingLog from "../../components/FeedingLog";
import AddFeedingForm from "../mothers/AddFeedingForm";

function BabyDashboardPage() {

  const { id, babyId } = useParams();
  const navigate = useNavigate();

  const [baby, setBaby] = useState(null);
  const [feeding, setFeeding] = useState([]);

  useEffect(() => {
    loadData();
  }, [id, babyId]);

  const loadData = async () => {
    try {

      const dashboard =
        await motherService.getDashboard(id);

      const selectedBaby =
        dashboard.babies.find(
          (b) => b.id === Number(babyId)
        );

      setBaby(selectedBaby);

      setFeeding(
        dashboard.feeding.filter(
          (f) => f.baby_id === Number(babyId)
        )
      );

    } catch (err) {
      console.log(err);
    }
  };

  const handleAddFeeding = async (data) => {
    try {

      await motherService.addFeeding({
        baby_id: Number(babyId),
        ...data
      });

      await loadData();

    } catch (err) {
      console.log(err);
    }
  };

  if (!baby) {
    return <p>טוען...</p>;
  }

  return (
    <div className="dashboard-container">

      <button
        className="secondary"
        onClick={() =>
          navigate(`/nurse/mother/${id}`)
        }
      >
        ⬅ חזרה לתיק האם
      </button>

      <h2>👶 תיק התינוק</h2>

      <BabyCard babies={[baby]} />

      <div className="card">

        <h3>🍼 הוספת האכלה</h3>

        <AddFeedingForm
          babyId={baby.id}
          onAdd={handleAddFeeding}
        />

      </div>

      <div className="card">

        <h3>📋 היסטוריית האכלות</h3>

        <FeedingLog feeding={feeding} />

      </div>

    </div>
  );
}

export default BabyDashboardPage;