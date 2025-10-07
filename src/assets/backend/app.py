

"""  cd src/assets/backend y luego   python app.py  levantar server """

from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)  # Permitir peticiones desde React/Vite

# 🔗 Conexión a MySQL
def get_db_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",        # tu usuario
        password="12345",   # tu contraseña
        database="gestion_productos"
    )

# 🟢 1. Listar productos
@app.route('/api/productos', methods=['GET'])
def listar_productos():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM productos")
    productos = cursor.fetchall()
    conn.close()
    return jsonify(productos)

# 🟢 2. Obtener un producto por ID
@app.route('/api/productos/<int:id>', methods=['GET'])
def obtener_producto(id):
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM productos WHERE id_producto = %s", (id,))
    producto = cursor.fetchone()
    conn.close()
    if producto:
        return jsonify(producto)
    return jsonify({"error": "Producto no encontrado"}), 404

# 🟢 3. Agregar producto
@app.route('/api/productos', methods=['POST'])
def agregar_producto():
    nuevo = request.json
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO productos (nombre, descripcion, precio, cantidad, categoria) VALUES (%s, %s, %s, %s, %s)",
            (
                nuevo['nombre'],
                nuevo.get('descripcion', ''),
                float(nuevo['precio']),
                int(nuevo['cantidad']),
                nuevo.get('categoria', '')
            )
        )
        conn.commit()
        conn.close()
        return jsonify({"success": True, "mensaje": "Producto agregado con éxito"}), 201
    except Exception as e:
        return jsonify({"success": False, "mensaje": str(e)}), 500

# 🟢 4. Modificar producto
@app.route('/api/productos/<int:id>', methods=['PUT'])
def modificar_producto(id):
    datos = request.json
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        # Verificar si el producto existe
        cursor.execute("SELECT * FROM productos WHERE id_producto = %s", (id,))
        producto_existente = cursor.fetchone()

        if not producto_existente:
            conn.close()
            return jsonify({"success": False, "mensaje": f"El producto con ID {id} no existe."}), 404

        # Ejecutar actualización
        cursor.execute(
            """
            UPDATE productos
            SET nombre = %s,
                descripcion = %s,
                precio = %s,
                cantidad = %s,
                categoria = %s,
                fecha_actualizacion = NOW()
            WHERE id_producto = %s
            """,
            (
                datos.get('nombre', ''),
                datos.get('descripcion', ''),
                float(datos.get('precio', 0)),
                int(datos.get('cantidad', 0)),
                datos.get('categoria', ''),
                id
            )
        )

        conn.commit()
        conn.close()
        return jsonify({"success": True, "mensaje": "Producto modificado con éxito."}), 200

    except Exception as e:
        return jsonify({"success": False, "mensaje": str(e)}), 500

# 🟢 5. Eliminar producto
@app.route('/api/productos/<int:id>', methods=['DELETE'])
def eliminar_producto(id):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM productos WHERE id_producto = %s", (id,))
        conn.commit()
        if cursor.rowcount == 0:  # 👈 Verifica si realmente se eliminó
            conn.close()
            return jsonify({"success": False, "mensaje": "El producto no existe"}), 404

        conn.close()
        return jsonify({"success": True, "mensaje": "Producto eliminado con éxito"})
    except Exception as e:
        return jsonify({"success": False, "mensaje": str(e)}), 500


if __name__ == '__main__':
    app.run(debug=True, port=5000)



