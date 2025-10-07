const API_URL = "http://localhost:5000/api/productos";

// 📌 Listar todos los productos
export async function listarProductos() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Error al listar productos");
  return await res.json();
}

// 📌 Obtener un producto por ID
export async function obtenerProducto(id) {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Error al obtener producto");
  return await res.json();
}

// 📌 Crear un producto
export async function crearProducto(data) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.mensaje || "Error al crear producto");
  return json; // devolvemos lo que mande la API
}

// 📌 Modificar un producto
export async function modificarProducto(id, data) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.mensaje || "Error al modificar producto");
  return json;
}

// 📌 Eliminar un producto
export async function eliminarProducto(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  // Si tu backend devuelve { success: true, mensaje: "..." }
  // o solo el objeto eliminado, manejamos ambos casos:
  const json = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(json.mensaje || "Error al eliminar producto");
  }

  return json || { success: true }; // fallback en caso de que no devuelva nada
}
