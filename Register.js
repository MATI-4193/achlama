import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { userService } from "../service/userService";

import FormWrapper from "../components/FormWrapper";
import Input from "../components/Input";
import Button from "../components/Button";

function Register() {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    phone: "",
    id_number: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await userService.register(form);

      const authData = {
        user: {
          id: data.id,
          full_name: data.full_name,
          email: data.email,
          role: data.role
        },
        token: data.token
      };

      localStorage.setItem("currentUser", JSON.stringify(authData));
      localStorage.setItem("token", data.token);

      navigate("/mother");

     } catch (err) {

      console.log(err);
    
      if (err.message) {
        console.log("SERVER:", err.message);
      }
    
      setError(err.message || "שגיאה בהרשמה");
    
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormWrapper title="הרשמה" onSubmit={handleSubmit}>
      <Input label="שם מלא" value={form.full_name}
        onChange={(val) => handleChange("full_name", val)} />

      <Input label="אימייל" value={form.email}
        onChange={(val) => handleChange("email", val)} />

      <Input label="סיסמה" type="password"
        value={form.password}
        onChange={(val) => handleChange("password", val)} />

      <Input label="טלפון"
        value={form.phone}
        onChange={(val) => handleChange("phone", val)} />

      <Input label="תעודת זהות"
        value={form.id_number}
        onChange={(val) => handleChange("id_number", val)} />

      <Button type="submit">
        {loading ? "נרשמת..." : "הרשמה"}
      </Button>

      {error && <p className="error">{error}</p>}

      <p>
        כבר יש לך חשבון? <Link to="/login">התחברי כאן</Link>
      </p>
    </FormWrapper>
  );
}

export default Register;