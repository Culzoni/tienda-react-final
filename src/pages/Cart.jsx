import { Link } from "react-router-dom";
import { useCarrito } from "../context/CarritoContext";

const Cart = () => {
  const {
    carrito,
    eliminarDelCarrito,
    incrementar,
    decrementar,
    vaciarCarrito,
  } = useCarrito();

  const totalCompra = carrito.reduce(
    (acc, item) => acc + Number(item.precio) * item.cantidad,
    0
  );

 
  if (carrito.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <h2>Tu Carrito está vacío 🛒</h2>
        <p>¡Agrega productos desde nuestro catálogo para comenzar!</p>
        <Link
          to="/productos"
          style={{
            display: "inline-block",
            marginTop: "15px",
            padding: "10px 20px",
            background: "#2c3e50",
            color: "white",
            textDecoration: "none",
            borderRadius: "5px",
          }}
        >
          Ver Productos
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Tu Carrito de Compras
      </h2>

      {/* Listado de productos en el carrito */}
      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {carrito.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "8px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <img
                src={item.imagen}
                alt={item.nombre}
                style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "4px" }}
              />
              <div>
                <h4 style={{ margin: 0 }}>{item.nombre}</h4>
                <p style={{ margin: "5px 0", color: "#555" }}>
                  Precio unitario: ${Number(item.precio).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Controles de cantidad y eliminar */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <button
                onClick={() => decrementar(item.id)}
                disabled={item.cantidad <= 1}
                style={{ padding: "5px 10px", cursor: "pointer" }}
              >
                -
              </button>
              <span style={{ fontWeight: "bold" }}>{item.cantidad}</span>
              <button
                onClick={() => incrementar(item.id)}
                style={{ padding: "5px 10px", cursor: "pointer" }}
              >
                +
              </button>

              <p style={{ fontWeight: "bold", margin: "0 15px" }}>
                ${(Number(item.precio) * item.cantidad).toLocaleString()}
              </p>

              <button
                onClick={() => eliminarDelCarrito(item.id)}
                style={{
                  background: "#e74c3c",
                  color: "white",
                  border: "none",
                  padding: "6px 10px",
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

      {/* Resumen y botones finales */}
      <div
        style={{
          marginTop: "30px",
          paddingTop: "20px",
          borderTop: "2px solid #eee",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <button
          onClick={vaciarCarrito}
          style={{
            background: "#95a5a6",
            color: "white",
            border: "none",
            padding: "10px 15px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Vaciar Carrito
        </button>

        <div style={{ textAlign: "right" }}>
          <h3>Total: ${totalCompra.toLocaleString()}</h3>
          <button
            onClick={() => {
              alert("¡Gracias por tu compra!");
              vaciarCarrito();
            }}
            style={{
              background: "#27ae60",
              color: "white",
              border: "none",
              padding: "12px 25px",
              borderRadius: "5px",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            Finalizar Compra
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
