import { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.userId);
      navigate("/");
      localStorage.setItem("token", res.data.token);
localStorage.setItem("userId", res.data.userId);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur de connexion");
    }
  };

  return (
    <div className="container py-5">
      <h2>Connexion</h2>
      <form onSubmit={handleSubmit} className="mt-4 col-md-6">
        <input
          type="email"
          placeholder="Email"
          className="form-control mb-3"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Mot de passe"
          className="form-control mb-3"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        {error && <div className="alert alert-danger">{error}</div>}
        <button className="btn btn-primary w-100">Se connecter</button>
      </form>
    </div>
  );
}
