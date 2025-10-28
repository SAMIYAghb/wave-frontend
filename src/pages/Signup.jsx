import { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/auth/signup", form);
      alert("Compte créé avec succès !");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'inscription");
    }
  };

  return (
    <div className="container py-5">
      <h2>Créer un compte</h2>
      <form onSubmit={handleSubmit} className="mt-4 col-md-6">
        <input
          type="text"
          placeholder="Nom"
          className="form-control mb-3"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          className="form-control mb-3"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Mot de passe (min 8 caractères)"
          className="form-control mb-3"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        {error && <div className="alert alert-danger">{error}</div>}
        <button className="btn btn-primary w-100">S'inscrire</button>
      </form>
    </div>
  );
}
