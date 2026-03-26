import { useState } from "react";

import { useNavigate } from "react-router-dom";

import API from "../../api/axios";

import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post(
        "/users/login",

        {
          email,

          password,
        }
      );

      localStorage.setItem(
        "token",

        res.data.token
      );

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Military Asset Login</h2>

        {error && <p className="error">{error}</p>}

        <input
          type="email"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button>Login</button>
        <p>
          create account ?
          <span onClick={() => navigate("/register")}>register</span>
        </p>
      </form>
    </div>
  );
}

export default Login;
