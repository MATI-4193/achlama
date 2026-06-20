import { useEffect, useState } from "react";

import FeedingLog from "../../components/FeedingLog";
import AddFeedingForm from "../mothers/AddFeedingForm";

import { motherService } from "../../service/motherService";

function MotherFeedingsPage() {

  const user = JSON.parse(localStorage.getItem("currentUser"));
  const motherId = user.mother_id;

  const [feeding, setFeeding] = useState([]);

  const [babyId, setBabyId] = useState(null);

  useEffect(() => {

    loadData();

  }, []);

  const loadData = async () => {

    const data = await motherService.getDashboard(motherId);

    setFeeding(data.feeding);

    if (data.babies.length > 0) {
      setBabyId(data.babies[0].id);
    }
  };

  const handleAddFeeding = async (feedingData) => {

    await motherService.addFeeding(
      motherId,
      feedingData
    );

    loadData();
  };

  return (
    <div>

      <h2>🍼 האכלות</h2>

      {babyId && (
        <AddFeedingForm
          babyId={babyId}
          onAdd={handleAddFeeding}
        />
      )}

      <FeedingLog feeding={feeding} />

    </div>
  );
}

export default MotherFeedingsPage;