import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const CrearProducto = () => {
const [nombre, setNombre] = useState("");
const [descripcion, setDescripcion] = useState("");
const [precio, setPrecio] = useState("");
const [imagen, setImagen] = useState("");
const [cargando, setCargando] = useState(false);

const navigate = useNavigate();

const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);

    
    const nuevoProducto = {
    nombre,
    descripcion,
    precio: Number(precio),
    imagen: imagen || "https://placeholder.com"
    };

    try {
    const response = await fetch("http://localhost:8080/api/productos", {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify(nuevoProducto),
    });

    if (!response.ok) {
        throw new Error("Error al guardar el producto en el servidor");
    }

    alert("✅ Producto guardado en PostgreSQL");
    await navigate("/"); 
    } catch (error) {
    console.error(error);
    alert("❌ No se pudo conectar con el backend");
    } finally {
    setCargando(false);
    }
};

return (
    <div style={{ maxWidth: "450px", margin: "2rem auto", padding: "1.5rem", border: "1px solid #ddd", borderRadius: "8px" }}>
    <h2>Agregar Nuevo Producto</h2>
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <input
        type="text"
        placeholder="Nombre del producto"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
        />
        <textarea
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        required
        />
        <input
        type="number"
        step="0.01"
        placeholder="Precio (ej: 45000)"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
        required
        />
        <input
        type="url"
        placeholder="URL de la imagen (opcional)"
        value={imagen}
        onChange={(e) => setImagen(e.target.value)}
        />
        <button type="submit" disabled={cargando}>
        {cargando ? "Guardando..." : "Guardar en Base de Datos"}
        </button>
    </form>
    </div>
);
};
