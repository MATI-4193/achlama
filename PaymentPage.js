import { useState } from "react";
import { useNavigate } from "react-router-dom";

function PaymentPage() {

  const navigate = useNavigate();

  const [card, setCard] = useState({
    holder: "",
    number: "",
    expiry: "",
    cvv: ""
  });

  const handleChange = (field, value) => {

    setCard({
      ...card,
      [field]: value
    });
  };

  const handlePayment = () => {

    alert("✅ התשלום התקבל בהצלחה");

    navigate("/mother");

    window.location.reload();
  };

  return (

    <div className="form-wrapper">

      <h2>💳 תשלום מאובטח</h2>

      <div
        style={{
          background: "linear-gradient(135deg,#7b5e3b,#b89665)",
          color: "white",
          padding: "20px",
          borderRadius: "16px",
          marginBottom: "25px"
        }}
      >

        <div
          style={{
            fontSize: "0.9rem",
            opacity: 0.8
          }}
        >
          ACHLAMA CARD
        </div>

        <div
          style={{
            marginTop: "25px",
            fontSize: "1.4rem",
            letterSpacing: "3px"
          }}
        >
          {card.number || "•••• •••• •••• ••••"}
        </div>

        <div
          style={{
            marginTop: "20px",
            display: "flex",
            justifyContent: "space-between"
          }}
        >
          <span>
            {card.holder || "CARD HOLDER"}
          </span>

          <span>
            {card.expiry || "MM/YY"}
          </span>
        </div>

      </div>

      <div className="input-group">

        <label>שם בעל הכרטיס</label>

        <input
          type="text"
          placeholder="ישראל ישראלי"
          value={card.holder}
          onChange={(e) =>
            handleChange(
              "holder",
              e.target.value
            )
          }
        />

      </div>

      <div className="input-group">

        <label>מספר כרטיס</label>

        <input
          type="text"
          placeholder="1234 5678 9012 3456"
          value={card.number}
          onChange={(e) =>
            handleChange(
              "number",
              e.target.value
            )
          }
        />

      </div>

      <div
        style={{
          display: "flex",
          gap: "15px"
        }}
      >

        <div
          className="input-group"
          style={{ flex: 1 }}
        >

          <label>תוקף</label>

          <input
            type="text"
            placeholder="MM/YY"
            value={card.expiry}
            onChange={(e) =>
              handleChange(
                "expiry",
                e.target.value
              )
            }
          />

        </div>

        <div
          className="input-group"
          style={{ flex: 1 }}
        >

          <label>CVV</label>

          <input
            type="password"
            placeholder="123"
            value={card.cvv}
            onChange={(e) =>
              handleChange(
                "cvv",
                e.target.value
              )
            }
          />

        </div>

      </div>

      <div
        style={{
          background: "#f8f8f8",
          padding: "12px",
          borderRadius: "10px",
          marginBottom: "20px",
          fontSize: "0.95rem"
        }}
      >
        🔒 התשלום מאובטח ומוצפן
      </div>

      <button
        className="primary"
        onClick={handlePayment}
      >
        שלם עכשיו
      </button>

    </div>
  );
}

export default PaymentPage;