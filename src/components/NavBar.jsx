import { Link } from "react-router-dom";
import { useCarrito } from "../context/CarritoContext";
import { useAuth } from "../context/AuthContext";

const NavBar = () => {
  const { totalProductos } = useCarrito();
  const { user, logout } = useAuth();

  return (
    <nav style={{ display: "flex", gap: "15px", alignItems: "center" }}>
      <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
        Inicio
      </Link>
      <Link to="/productos" style={{ color: "#fff", textDecoration: "none" }}>
        Productos
      </Link>
      <Link to="/carrito" style={{ color: "#fff", textDecoration: "none" }}>
        Carrito ({totalProductos})
      </Link>

      {user ? (
        <>
          <Link to="/admin" style={{ color: "#f1c40f", textDecoration: "none", fontWeight: "bold" }}>
            Panel Admin
          </Link>
          <button
            onClick={logout}
            style={{
              background: "#e74c3c",
              color: "#fff",
              border: "none",
              padding: "4px 10px",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Salir
          </button>
        </>
      ) : (
        <Link to="/login" style={{ color: "#2ecc71", textDecoration: "none", fontWeight: "bold" }}>
          Login
        </Link>
      )}
    </nav>
  );
};

export default NavBar;
