import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "../api/axios";


export default function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);

  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get(`/books/${id}`).then((res) => setBook(res.data));
  }, [id]);

const handleLike = async (bookId, likeValue) => {
  try {
    await axios.post(`http://localhost:3000/api/books/${bookId}/like`, 
      { userId, like: likeValue },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    // rafraîchir la liste des livres après vote
    const res = await axios.get('http://localhost:3000/api/books', {
      headers: { Authorization: `Bearer ${token}` }
    });
    setBook(res.data);
  } catch (err) {
    console.error(err);
  }
};




  const handleDelete = async () => {
    if (!window.confirm("Supprimer ce livre ?")) return;
    await axios.delete(`/books/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    navigate("/");
  };

  if (!book) return <p>Chargement...</p>;

  const isOwner = book.userId === userId;

  return (
    <div className="container py-4">
      <img src={book.imageUrl} className="img-fluid mb-4" alt={book.title} />
      <h2>{book.title}</h2>
      <p className="text-muted">{book.author}</p>
      <p><strong>Catégorie:</strong> {book.category}</p>
      <p>{book.review}</p>

      <div className="mt-3">
<button className={`btn btn-success me-2 ${book.usersLiked.includes(userId) ? 'active' : ''}`} 
        onClick={() => handleLike(1)}>👍</button>
<button className={`btn btn-danger ${book.usersDisliked.includes(userId) ? 'active' : ''}`} 
        onClick={() => handleLike(-1)}>👎</button>

      </div>

      {isOwner && (
        <div className="mt-4">
          <Link className="btn btn-warning me-2" to={`/edit/${id}`}>Modifier</Link>
          <button onClick={handleDelete} className="btn btn-danger">Supprimer</button>
        </div>
      )}
      <button className="btn btn-secondary my-3" onClick={() => navigate('/')}>
  ⬅ Retour à l'accueil
</button>
    </div>
    
  );
  
}
