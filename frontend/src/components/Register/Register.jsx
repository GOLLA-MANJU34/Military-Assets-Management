import { useState } from "react";

import { useNavigate } from "react-router-dom";

import API from "../../api/axios";

import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    base: "",
  });

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,

      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post(
        "/users/register",

        form
      );

      setSuccess("Registration successful");

      setError("");

      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");

      setSuccess("");
    }
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        {error && <p className="error">{error}</p>}

        {success && <p className="success">{success}</p>}

        <input name="name" placeholder="name" onChange={handleChange} />

        <input name="email" placeholder="email" onChange={handleChange} />

        <input
          name="password"
          type="password"
          placeholder="password"
          onChange={handleChange}
        />

        <select name="role" onChange={handleChange}>
          <option value="">select role</option>

          <option>Admin</option>

          <option>Base Commander</option>

          <option>Logistics Officer</option>
        </select>

        <input name="base" placeholder="base" onChange={handleChange} />

        <button>Register</button>
      </form>
    </div>
  );
}

export default Register;
