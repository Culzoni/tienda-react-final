import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [esRegistro, setEsRegistro] = useState(false);
  const [error, setError] = useState("");

  const { login, registrar } = useAuth();
  const navigate = useNavigate();

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (esRegistro) {
        await registrar(email, password);
      } else {
        await login(email, password);
      }
      navigate("/admin");
    } catch (err) {
      console.error(err);
      setError("Error de autenticación. Verifica tu correo y contraseña (mínimo 6 caracteres).");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h2 style={{ textAlign: "center" }}>{esRegistro ? "Crear Cuenta" : "Iniciar Sesión"}</h2>

      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

      <form onSubmit={manejarSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input
          type="email"
          placeholder="Correo electrónico (ej: admin@gmail.com)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <button
          type="submit"
          style={{ padding: "10px", background: "#2c3e50", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
        >
          {esRegistro ? "Registrarse" : "Ingresar"}
        </button>
      </form>

      <p style={{ textAlign: "center", marginTop: "15px" }}>
        {esRegistro ? "¿Ya tienes cuenta?" : "¿No tienes cuenta?"}{" "}
        <button
          type="button"
          onClick={() => setEsRegistro(!esRegistro)}
          style={{ background: "none", border: "none", color: "#2980b9", textDecoration: "underline", cursor: "pointer" }}
        >
          {esRegistro ? "Inicia sesión aquí" : "Regístrate aquí"}
        </button>
      </p>
    </div>
  );
};

export default Login;
