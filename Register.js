import { useState } from "react";
import { useLocation } from "react-router-dom";

export default function Register() {
  const location = useLocation();
  const preselectedCourse = location.state?.course || "";

  const [form, setForm] = useState({
    name: "",
    email: "",
    course: preselectedCourse
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div>
        <h3>thank you, {form.name}!</h3>
        <p>your interest in <strong>{form.course}</strong> has been recorded.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2>Register</h2>

      <label>name:</label>
      <input
        name="name"
        placeholder="Enter your name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <label>email:</label>
      <input
        name="email"
        type="email"
        placeholder="enter your email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <label>course:</label>
      <input
        name="course"
        placeholder="course you are interested in"
        value={form.course}
        onChange={handleChange}
        required
      />

      <button type="submit" style={styles.button}>submit</button>
    </form>
  );
}

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "0.8rem",
    padding: "1rem",
    maxWidth: "400px",
    backgroundColor: "#ffffff",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
  },
  button: {
    marginTop: "0.5rem",
    padding: "0.6rem",
    backgroundColor: "#41bb4f",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold"
  }
};