import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";

const ProductDetail = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerProducto = async () => {
      try {
        setCargando(true);
        const docRef = doc(db, "productos", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setProducto({ id: docSnap.id, ...docSnap.data() });
        } else {
          setProducto(null);
        }
      } catch (err) {
        console.error("Error al traer el detalle:", err);
        setError("Hubo un error al cargar el producto.");
      } finally {
        setCargando(false);
      }
    };

    obtenerProducto();
  }, [id]);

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
        <button style={{ background: "#27ae60", color: "white", border: "none", padding: "10px 15px", borderRadius: "5px", cursor: "pointer" }}>
          Añadir al Carrito
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
