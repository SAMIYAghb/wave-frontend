import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-light px-4">
      <Link className="navbar-brand" to="/">📚 Wave</Link>

      <div className="ms-auto">
        {!token ? (
          <>
            <Link to="/login" className="btn btn-outline-primary mx-1">Login</Link>
            <Link to="/signup" className="btn btn-primary mx-1">Sign Up</Link>
          </>
        ) : (
          <>
            <Link to="/add" className="btn btn-success mx-1">+ Add Book</Link>
            <button onClick={handleLogout} className="btn btn-danger mx-1">Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}
