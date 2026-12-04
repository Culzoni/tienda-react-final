import { useState, useEffect } from "react";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase/config";

const Admin = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editandoId, setEditandoId] = useState(null);

  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [categoria, setCategoria] = useState("");
  const [imagen, setImagen] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [errorForm, setErrorForm] = useState("");

  const productosRef = collection(db, "productos");

  const cargarProductos = async () => {
    setLoading(true);
    const snapshot = await getDocs(productosRef);
    setProductos(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    setLoading(false);
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const limpiarFormulario = () => {
    setNombre("");
    setPrecio("");
    setCategoria("");
    setImagen("");
    setDescripcion("");
    setEditandoId(null);
    setErrorForm("");
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setErrorForm("");

    if (!nombre.trim()) return setErrorForm("El nombre es obligatorio.");
    if (Number(precio) <= 0 || isNaN(Number(precio))) return setErrorForm("El precio debe ser mayor que cero.");

    const datosProducto = {
      nombre,
      precio: Number(precio),
      categoria: categoria || "General",
      imagen: imagen || "https://placeholder.com",
      descripcion: descripcion || "Sin descripción",
    };

    try {
      if (editandoId) {
        const docRef = doc(db, "productos", editandoId);
        await updateDoc(docRef, datosProducto);
        alert("Producto actualizado con éxito");
      } else {
        await addDoc(productosRef, datosProducto);
        alert("Producto agregado con éxito");
      }
      limpiarFormulario();
      cargarProductos();
    } catch (err) {
      console.error(err);
      setErrorForm("Error al guardar en Firebase.");
    }
  };

  const prepararEdicion = (prod) => {
    setEditandoId(prod.id);
    setNombre(prod.nombre);
    setPrecio(prod.precio);
    setCategoria(prod.categoria);
    setImagen(prod.imagen);
    setDescripcion(prod.descripcion);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const eliminarProducto = async (id, nombreProd) => {
    const confirmar = window.confirm(`¿Estás seguro de que deseas eliminar "${nombreProd}"?`);
    if (!confirmar) return;

    try {
      await deleteDoc(doc(db, "productos", id));
      cargarProductos();
    } catch (err) {
      console.error(err);
      alert("Error al eliminar el producto.");
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Panel de Administración (CRUD)</h2>

      {/* Formulario Agregar / Editar */}
      <form onSubmit={manejarSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "20px", border: "1px solid #ccc", borderRadius: "8px", marginBottom: "30px" }}>
        <h3>{editandoId ? "Editar Producto" : "Agregar Nuevo Producto"}</h3>
        {errorForm && <p style={{ color: "red", margin: 0 }}>{errorForm}</p>}

        <input type="text" placeholder="Nombre del producto *" value={nombre} onChange={(e) => setNombre(e.target.value)} style={{ padding: "8px" }} />
        <input type="number" placeholder="Precio *" value={precio} onChange={(e) => setPrecio(e.target.value)} style={{ padding: "8px" }} />
        <input type="text" placeholder="Categoría" value={categoria} onChange={(e) => setCategoria(e.target.value)} style={{ padding: "8px" }} />
        <input type="text" placeholder="URL de la imagen" value={imagen} onChange={(e) => setImagen(e.target.value)} style={{ padding: "8px" }} />
        <textarea placeholder="Descripción" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} style={{ padding: "8px" }} />

        <div style={{ display: "flex", gap: "10px" }}>
          <button type="submit" style={{ padding: "10px 15px", background: "#27ae60", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
            {editandoId ? "Guardar Cambios" : "Crear Producto"}
          </button>
          {editandoId && (
            <button type="button" onClick={limpiarFormulario} style={{ padding: "10px 15px", background: "#7f8c8d", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
              Cancelar Edición
            </button>
          )}
        </div>
      </form>

      {/* Lista para gestionar */}
      <h3>Productos en Catálogo</h3>
      {loading ? (
        <p>Cargando productos...</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {productos.map((prod) => (
            <div key={prod.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", border: "1px solid #eee", padding: "10px", borderRadius: "6px" }}>
              <div>
                <strong>{prod.nombre}</strong> - ${Number(prod.precio).toLocaleString()}
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button onClick={() => prepararEdicion(prod)} style={{ background: "#f39c12", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer" }}>
                  Editar
                </button>
                <button onClick={() => eliminarProducto(prod.id, prod.nombre)} style={{ background: "#e74c3c", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer" }}>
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
