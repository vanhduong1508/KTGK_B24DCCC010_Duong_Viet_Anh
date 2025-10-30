import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <h2 onClick={() => navigate("/")} className="logo">
        Blog Management
      </h2>
      <div className="links">
        <NavLink to="/" end>
          Trang chủ
        </NavLink>
        <NavLink to="/create">Viết bài</NavLink>
      </div>
    </nav>
  );
}
