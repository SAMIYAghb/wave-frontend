import { useEffect, useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import jwt_decode from "jwt-decode";

export default function Home() {
  const [books, setBooks] = useState([]);
  const navigate = useNavigate();

  // Récupérer userId depuis le token stocké
  const token = localStorage.getItem("token");
// const userId = token ? jwt_decode(token).userId : null;
const userId = token ? JSON.parse(atob(token.split('.')[1])).userId : null;
  // Fetch livres
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get("/books", {
          headers: token ? { Authorization: `Bearer ${token}` } : {}
        });
        setBooks(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchBooks();
  }, [token]);

  // Like / Dislike
  const handleLike = async (bookId, likeValue) => {
    try {
      await axios.post(
        `/books/${bookId}/like`,
        { userId, like: likeValue },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // Rafraîchir la liste
      const res = await axios.get("/books", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Supprimer un livre
  const handleDelete = async (bookId) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce livre ?")) return;
    try {
      await axios.delete(`/books/${bookId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBooks(books.filter(b => b._id !== bookId));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Tous les livres 📖</h2>

      <div className="row">
        {books.map(book => (
          <div key={book._id} className="col-md-4 mb-3">
            <div className="card">
              <img src={book.imageUrl} className="card-img-top" alt={book.title} />
              <div className="card-body">
                <h5 className="card-title">{book.title}</h5>
                <p>Auteur : {book.author}</p>
                <p>Créé par : {book.creatorName}</p>
                <p>Likes: {book.likes} | Dislikes: {book.dislikes}</p>

                <button className="btn btn-primary me-2" onClick={() => navigate(`/book/${book._id}`)}>
                  Détails
                </button>

                {book.isOwner && (
                  <>
                    <button className="btn btn-warning me-2" onClick={() => navigate(`/edit/${book._id}`)}>
                      Modifier
                    </button>
                    <button className="btn btn-danger" onClick={() => handleDelete(book._id)}>
                      Supprimer
                    </button>
                  </>
                )}

                <button 
                  className={`btn btn-success me-2 ${book.usersLiked.includes(userId) ? 'active' : ''}`}
                  onClick={() => handleLike(book._id, 1)}
                >
                  👍
                </button>

                <button 
                  className={`btn btn-danger ${book.usersDisliked.includes(userId) ? 'active' : ''}`}
                  onClick={() => handleLike(book._id, -1)}
                >
                  👎
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
