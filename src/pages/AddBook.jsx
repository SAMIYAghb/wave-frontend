import { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function AddBook() {
  const [form, setForm] = useState({
    title: "",
    author: "",
    publisher: "",
    category: "",
    review: "",
  });
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    const data = new FormData();
    data.append("image", file);
    data.append("book", JSON.stringify({ ...form, userId }));

    try {
      await axios.post("/books", data, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Livre ajouté !");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l'ajout du livre");
    }
  };

  return (
    <div className="container py-5">
      <h2>Ajouter un livre</h2>
      <form onSubmit={handleSubmit} className="mt-4 col-md-8">
        <input type="text" placeholder="Titre" className="form-control mb-3"
          onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input type="text" placeholder="Auteur" className="form-control mb-3"
          onChange={(e) => setForm({ ...form, author: e.target.value })} />
        <input type="text" placeholder="Éditeur" className="form-control mb-3"
          onChange={(e) => setForm({ ...form, publisher: e.target.value })} />
        <input type="text" placeholder="Catégorie" className="form-control mb-3"
          onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <textarea placeholder="Votre avis" className="form-control mb-3"
          onChange={(e) => setForm({ ...form, review: e.target.value })}></textarea>

        <input type="file" className="form-control mb-3"
          onChange={(e) => setFile(e.target.files[0])} />

        <button className="btn btn-success w-100">Publier le livre</button>
      </form>
    </div>
  );
}
