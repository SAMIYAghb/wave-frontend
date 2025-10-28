import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [file, setFile] = useState(null);

  useEffect(() => {
    api.get(`/books/${id}`)
      .then(res => setForm(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form) return;

    const userToken = localStorage.getItem("token");
    if (!userToken) return alert('Tu dois être connecté');

    const data = new FormData();
    // si on veut garder l'image actuelle et ne pas la changer, on n'ajoute pas de file
    if (file) data.append("image", file);
    // On envoie le reste comme JSON string dans "book" (conforme au backend)
    data.append("book", JSON.stringify({
      title: form.title,
      author: form.author,
      publisher: form.publisher,
      category: form.category,
      review: form.review
    }));

    try {
      // Ne pas définir manuellement 'Content-Type'
      await api.put(`/books/${id}`, data, {
        headers: { Authorization: `Bearer ${userToken}` }
      });
      alert('Livre mis à jour');
      navigate('/');
    } catch (err) {
      console.error('Update error', err);
      alert(err.response?.data?.message || 'Erreur lors de la modification');
    }
  };

  if (!form) return <div>Chargement...</div>;

  return (
    <div className="container py-4">
      <button className="btn btn-secondary my-3" onClick={() => navigate('/')}>
  ⬅ Retour à l'accueil
</button>
      <h2>Modifier</h2>
      <form onSubmit={handleSubmit} className="col-md-8">
        <input value={form.title || ''} onChange={e => setForm({...form, title: e.target.value})} className="form-control mb-2" />
        <input value={form.author || ''} onChange={e => setForm({...form, author: e.target.value})} className="form-control mb-2" />
        <input value={form.publisher || ''} onChange={e => setForm({...form, publisher: e.target.value})} className="form-control mb-2" />
        <input value={form.category || ''} onChange={e => setForm({...form, category: e.target.value})} className="form-control mb-2" />
        <textarea value={form.review || ''} onChange={e => setForm({...form, review: e.target.value})} className="form-control mb-2" />
        <input type="file" onChange={e => setFile(e.target.files[0])} className="form-control mb-2" />
        <button className="btn btn-primary">Enregistrer</button>
      </form>
    </div>
    
    
  );
}