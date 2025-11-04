import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../service/AppService"; // asegúrate que api esté bien configurado

const HomeP = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Cargar productos al iniciar
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products");
        setProducts(res.data);
      } catch (err) {
        console.error("❌ Error loading products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // 🔹 Eliminar producto
  const deleteProduct = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este producto?")) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter((p) => p.id !== id));
    } catch (err) {
      console.error("❌ Error deleting product:", err);
      alert("No se pudo eliminar el producto.");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-green-700">📦 Productos</h2>
        <Link
          to="/products/create"
          className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition"
        >
          ➕ Agregar Producto
        </Link>
      </div>

      {/* 🔹 Mostrar cargando o lista */}
      {loading ? (
        <p className="text-gray-600 text-center">Cargando productos...</p>
      ) : products.length === 0 ? (
        <p className="text-gray-500 text-center">No hay productos disponibles.</p>
      ) : (
        <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-green-200 text-left">
              <th className="p-3">#</th>
              <th className="p-3">Nombre</th>
              <th className="p-3">Precio</th>
              <th className="p-3">Descripción</th>
              <th className="p-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={p.id} className="border-t hover:bg-green-50 transition">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{p.name}</td>
                <td className="p-3">${p.price}</td>
                <td className="p-3">{p.description}</td>
                <td className="p-3 text-center">
                  <Link
                    to={`/products/edit/${p.id}`}
                    className="text-blue-600 hover:underline mx-2"
                  >
                    ✏️ Editar
                  </Link>
                  <button
                    onClick={() => deleteProduct(p.id)}
                    className="text-red-600 hover:underline mx-2"
                  >
                    🗑️ Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default HomeP;
