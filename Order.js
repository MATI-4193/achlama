import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { orderService } from "../service/orderService";

function OrderPage() {

  const navigate = useNavigate();

  const auth =
    JSON.parse(
      localStorage.getItem("currentUser")
    );

  // חשוב מאוד:
  // משתמשים ב-mother_id
  // ולא ב-user.id

  const motherId =
  auth?.user?.id;
  const PROGRAMS = [

    {
      id: 4,
      name: "בייסיק",
      price: 1500
    },

    {
      id: 5,
      name: "קלאסי",
      price: 2200
    },

    {
      id: 6,
      name: "פרימיום",
      price: 3000
    }
  ];

  const [form, setForm] = useState({

    program_id: 4,

    start_date: "",

    end_date: "",

    babies_count: 1,

    extra_days: 0,

    notes: ""
  });

  const [price, setPrice] =
    useState(1500);

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleChange = (
    field,
    value
  ) => {

    const updated = {

      ...form,

      [field]: value
    };

    setForm(updated);

    calculatePrice(updated);
  };

  const calculatePrice = (
    currentForm
  ) => {

    const selectedProgram =
      PROGRAMS.find(
        p =>
          p.id ===
          Number(currentForm.program_id)
      );

    const basePrice =
      Number(
        selectedProgram?.price || 0
      );

    const extraDaysPrice =
      Number(currentForm.extra_days)
      * 300;

    const babiesPrice =
      (
        Number(
          currentForm.babies_count
        ) - 1
      ) * 400;

    const total =
      basePrice +
      extraDaysPrice +
      babiesPrice;

    setPrice(total);

    return total;
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");

    setLoading(true);

    try {

      if (!motherId) {

        setError(
          "לא נמצא mother_id"
        );

        setLoading(false);

        return;
      }

      if (
        !form.start_date ||
        !form.end_date
      ) {

        setError(
          "יש לבחור תאריכים"
        );

        setLoading(false);

        return;
      }

      const days =

        (
          new Date(form.end_date) -
          new Date(form.start_date)
        )

        /

        (
          1000 *
          60 *
          60 *
          24
        );

      if (days <= 0) {

        setError(
          "תאריכים לא תקינים"
        );

        setLoading(false);

        return;
      }
      const today = new Date();

      today.setHours(0,0,0,0);
      
      const startDate =
        new Date(form.start_date);
      
      if (startDate < today) {
      
        setError("לא ניתן להזמין תאריך שעבר");
      
        setLoading(false);
      
        return;
      }
      const total_price =
        calculatePrice(form);

      await orderService.createOrder({

        mother_id: motherId,

        program_id:
          form.program_id,

        start_date:
          form.start_date,

        end_date:
          form.end_date,

        babies_count:
          form.babies_count,

        extra_days:
          form.extra_days,

        notes:
          form.notes,

        total_price
      });

      alert(
        "ההזמנה נוצרה בהצלחה"
      );

      navigate("/payment");

      window.location.reload();

    } catch (err) {

      console.log(err);

      setError(
        "שגיאה ביצירת הזמנה"
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="form-wrapper">

      <h2>
        יצירת הזמנה
      </h2>

      <form onSubmit={handleSubmit}>

        <div className="input-group">

          <label>
            חבילה
          </label>

          <select

            value={form.program_id}

            onChange={(e) =>
              handleChange(
                "program_id",

                Number(
                  e.target.value
                )
              )
            }
          >

            {PROGRAMS.map(program => (

              <option

                key={program.id}

                value={program.id}
              >

                {program.name}

                {" - "}

                ₪{program.price}

              </option>
            ))}
          </select>
        </div>

        <div className="input-group">

          <label>
            תאריך כניסה
          </label>

          <input

            type="date"

            value={form.start_date}

            onChange={(e) =>
              handleChange(
                "start_date",

                e.target.value
              )
            }
          />
        </div>

        <div className="input-group">

          <label>
            תאריך יציאה
          </label>

          <input

            type="date"

            value={form.end_date}

            onChange={(e) =>
              handleChange(
                "end_date",

                e.target.value
              )
            }
          />
        </div>

        <div className="input-group">

          <label>
            מספר תינוקות
          </label>

          <input

            type="number"

            min="1"

            value={form.babies_count}

            onChange={(e) =>
              handleChange(
                "babies_count",

                Number(
                  e.target.value
                )
              )
            }
          />
        </div>

        <div className="input-group">

          <label>
            ימים נוספים
          </label>

          <input

            type="number"

            min="0"

            value={form.extra_days}

            onChange={(e) =>
              handleChange(
                "extra_days",

                Number(
                  e.target.value
                )
              )
            }
          />
        </div>

        <div className="input-group">

          <label>
            הערות
          </label>

          <textarea

            value={form.notes}

            onChange={(e) =>
              handleChange(
                "notes",

                e.target.value
              )
            }
          />
        </div>

        <div
          style={{
            marginBottom: "25px",
            fontSize: "1.3rem",
            fontWeight: "700"
          }}
        >

          💰 מחיר סופי:

          {" "}

          ₪{price}

        </div>

        <button

          className="primary"

          type="submit"
        >

          {
            loading

              ? "שולח..."

              : "המשך לתשלום"
          }

        </button>

        {error && (

          <p className="error">

            {error}

          </p>
        )}

      </form>

    </div>
  );
}

export default OrderPage;