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
    const obtenerProductos = async () => {
      try {
        setLoading(true);
        // 1. Llamamos a nuestra API REST hecha en Java + Spring Boot
        const respuesta = await fetch("http://localhost:8080/api/productos");

        // 2. Verificamos si el servidor respondió bien (código HTTP 200)
        if (!respuesta.ok) {
          throw new Error("Error en la respuesta del servidor Java");
        }

        // 3. Convertimos la respuesta JSON en un Array de objetos JavaScript
        const datos = await respuesta.json();

        // 4. Guardamos los productos en el estado de React
        setProductos(datos);
      } catch (err) {
        console.error("Error al obtener productos:", err);
        setError("Error al cargar los productos desde el servidor Java.");
      } finally {
        setLoading(false);
      }
    };

    obtenerProductos();
  }, []);

  const productosFiltrados = productos.filter((prod) =>
    prod.nombre?.toLowerCase().includes(busqueda.toLowerCase())
  );
  
  const indiceUltimo = paginaActual * productosPorPagina;
  const indicePrimero = indiceUltimo - productosPorPagina;
  const productosActuales = productosFiltrados.slice(indicePrimero, indiceUltimo);
  const totalPaginas = Math.ceil(productosFiltrados.length / productosPorPagina);

  const manejarBusqueda = (e) => {
    setBusqueda(e.target.value);
    setPaginaActual(1); 
  };

  if (loading) return <p style={{ textAlign: "center" }}>Cargando catálogo...</p>;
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
