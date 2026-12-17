import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCarrito } from "../context/CarritoContext";

const ProductDetail = () => {
  const { id } = useParams();
  const { agregarAlCarrito } = useCarrito();

  const [agregado, setAgregado] = useState(false);
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerProducto = async () => {
      try {
        setCargando(true);
        setError(null);

        const response = await fetch(`http://localhost:8080/api/productos/${id}`);
        
        if (response.status === 404) {
          setProducto(null);
          return
        }
        
        if (!response.ok) {
          throw new Error("Error en la respuesta del servidor");
        }

        const data = await response.json();
        setProducto(data);
      } catch (err) {
        console.error("Error al traer el detalle:", err);
        setError("Hubo un error al cargar el producto.");
      } finally {
        setCargando(false);
      }
    };

  void obtenerProducto();
  }, [id]);

  const handleAgregarAlCarrito = () => {
    agregarAlCarrito(producto);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 2000); 
  }

  if (cargando) return <p style={{ textAlign: "center" }}>Cargando detalle...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;
  if (!producto) return <p style={{ textAlign: "center" }}>El producto no existe. <Link to="/productos">Volver al catálogo</Link></p>;

  return (
    <div style={{ display: "flex", gap: "30px", maxWidth: "600px", margin: "0 auto", padding: "20px", border: "1px solid #eee" }}>
      <img src={producto.imagen} alt={producto.nombre} style={{ width: "250px", height: "250px", objectFit: "cover" }} />
      <div>
        <h2>{producto.nombre}</h2>
        <p style={{ color: "#7f8c8d", fontStyle: "italic" }}>Categoría: {producto.categoria}</p>
        <p>{producto.descripcion}</p>
        <h3 style={{ color: "#2c3e50" }}>${Number(producto.precio).toLocaleString()}</h3>
        <button 
          onClick={handleAgregarAlCarrito}
          style={{ 
          background: "#27ae60", 
          color: "white", 
          border: "none", 
          padding: "10px 15px", 
          borderRadius: "5px", 
          cursor: "pointer",
          transition: "background 0.3s"
        }}
      >
        {agregado ? "Agregado al carrito" : "Añadir al Carrito"}
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
