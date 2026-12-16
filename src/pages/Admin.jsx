import { useState, useEffect } from "react";

const API_URL = "http://localhost:8080/api/productos";

const Admin = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editandoId, setEditandoId] = useState(null);

  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [imagen, setImagen] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [errorForm, setErrorForm] = useState("");

  const cargarProductos = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Error al obtener productos");
      const data = await response.json();
      setProductos(data);
    } catch (err) {
      console.error(err);
      setErrorForm("No se pudo conectar con el servidor Java (puerto 8080).");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  void  cargarProductos();
  }, []);

  const limpiarFormulario = () => {
    setNombre("");
    setPrecio("");
    setImagen("");
    setDescripcion("");
    setEditandoId(null);
    setErrorForm("");
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setErrorForm("");

    if (!nombre.trim()) return setErrorForm("El nombre es obligatorio.");
    if (Number(precio) <= 0 || Number.isNaN(Number(precio))) {
      return setErrorForm("El precio debe ser mayor que cero.");
    }

    const datosProducto = {
      nombre,
      descripcion: descripcion || "Sin descripción",
      precio: Number(precio),
      imagen: imagen || "https://placeholder.com",
    };

    try {
      if (editandoId) {
        const response = await fetch(`${API_URL}/${editandoId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(datosProducto),
        });
        if (!response.ok) throw new Error("Error al actualizar");
        alert("✅ Producto actualizado en PostgreSQL");
      } else {

        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(datosProducto),
        });
        if (!response.ok) throw new Error("Error al crear");
        alert("✅ Producto agregado a PostgreSQL");
      }

      limpiarFormulario();
      await cargarProductos();
    } catch (err) {
      console.error(err);
      setErrorForm("Error al guardar el producto en el backend.");
    }
  };

  const prepararEdicion = (prod) => {
    setEditandoId(prod.id);
    setNombre(prod.nombre);
    setPrecio(prod.precio);
    setImagen(prod.imagen || "");
    setDescripcion(prod.descripcion || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const eliminarProducto = async (id, nombreProd) => {
    const confirmar = window.confirm(`¿Estás seguro de que deseas eliminar "${nombreProd}"?`);
    if (!confirmar) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Error al eliminar");
      await cargarProductos();
    } catch (err) {
      console.error(err);
      alert("Error al eliminar el producto del servidor.");
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Panel de Administración (CRUD)</h2>

      <form
        onSubmit={manejarSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          marginBottom: "30px",
        }}
      >
        <h3>{editandoId ? "Editar Producto" : "Agregar Nuevo Producto"}</h3>
        {errorForm && <p style={{ color: "red", margin: 0 }}>{errorForm}</p>}

        <input
          type="text"
          placeholder="Nombre del producto *"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          style={{ padding: "8px" }}
        />
        <input
          type="number"
          placeholder="Precio *"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          style={{ padding: "8px" }}
        />
        <input
          type="text"
          placeholder="URL de la imagen"
          value={imagen}
          onChange={(e) => setImagen(e.target.value)}
          style={{ padding: "8px" }}
        />
        <textarea
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          style={{ padding: "8px" }}
        />

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            type="submit"
            style={{
              padding: "10px 15px",
              background: "#27ae60",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {editandoId ? "Guardar Cambios" : "Crear Producto"}
          </button>
          {editandoId && (
            <button
              type="button"
              onClick={limpiarFormulario}
              style={{
                padding: "10px 15px",
                background: "#7f8c8d",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Cancelar Edición
            </button>
          )}
        </div>
      </form>

      <h3>Productos en Catálogo</h3>
      {loading ? (
        <p>Cargando productos...</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {productos.map((prod) => (
            <div
              key={prod.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                border: "1px solid #eee",
                padding: "10px",
                borderRadius: "6px",
              }}
            >
              <div>
                <strong>{prod.nombre}</strong> - ${Number(prod.precio).toLocaleString()}
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() => prepararEdicion(prod)}
                  style={{
                    background: "#f39c12",
                    color: "white",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Editar
                </button>
                <button
                  onClick={() => eliminarProducto(prod.id, prod.nombre)}
                  style={{
                    background: "#e74c3c",
                    color: "white",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Admin;
