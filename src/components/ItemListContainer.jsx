import { useEffect, useState } from "react";
import Item from "./Item";

const ItemListContainer = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [paginaActual, setPaginaActual] = useState(1);
  const productosPorPagina = 10;

  useEffect(() => {
    const timer = setTimeout(() => {
    const obtenerProductos = async () => {
      try {
        setLoading(true);
        setError(null);

        const url = busqueda.trim() ? `http://localhost:8080/api/productos?nombre=${encodeURIComponent(busqueda)}` : "http://localhost:8080/api/productos";
        const respuesta = await fetch(url);

        if (!respuesta.ok) {
          throw new Error("Error en la respuesta del servidor Java");
        }

        const datos = await respuesta.json();
        setProductos(datos);
      } catch (err) {
        console.error("Error al obtener productos:", err);
        setError("Error al cargar los productos desde el servidor Java.");
      } finally {
        setLoading(false);
      }
    };

    void obtenerProductos();
  }, 300);

  return () => clearTimeout(timer);
  }, [busqueda]);

  const indiceUltimo = paginaActual * productosPorPagina;
  const indicePrimero = indiceUltimo - productosPorPagina;
  const productosActuales = productos.slice(indicePrimero, indiceUltimo);
  const totalPaginas = Math.ceil(productos.length / productosPorPagina);

  const manejarBusqueda = (e) => {
    setBusqueda(e.target.value);
    setPaginaActual(1); 
  };

  if (error) return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "0 20px" }}>
      {/* Barra de búsqueda */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Buscar producto..."
          value={busqueda}
          onChange={manejarBusqueda}
          style={{ padding: "8px", width: "300px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
      </div>

      {/* Grilla de productos */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px" }}>
        {productosActuales.length > 0 ? (
          productosActuales.map((prod) => <Item key={prod.id} producto={prod} />)
        ) : (
          <p style={{ textAlign: "center", gridColumn: "1 / -1" }}>No se encontraron productos.</p>
        )}
      </div>

      {/* Paginador */}
      {totalPaginas > 1 && (
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "30px" }}>
          <button
            onClick={() => setPaginaActual((prev) => Math.max(prev - 1, 1))}
            disabled={paginaActual === 1}
          >
            Anterior
          </button>
          <span>
            Página {paginaActual} de {totalPaginas}
          </span>
          <button
            onClick={() => setPaginaActual((prev) => Math.min(prev + 1, totalPaginas))}
            disabled={paginaActual === totalPaginas}
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
};

export default ItemListContainer;
