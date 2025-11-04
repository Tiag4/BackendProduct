import React, { useEffect, useState } from "react";
import { api } from "../../service/AppService";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  const loadProducts = async () => {
    const res = await api.get("/products");
    setProducts(res.data);
  };

  const deleteProduct = async (id) => {
    await api.delete(`/products/${id}`);
    loadProducts();
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="container">
      <h2>Lista de Productos</h2>
      <a href="/add-product" className="btn btn-primary mb-3">Agregar Producto</a>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Descripción</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.productname}</td>
              <td>${p.price}</td>
              <td>{p.stock}</td>
              <td>{p.description}</td>
              <td>
                <button onClick={() => deleteProduct(p.id)} className="btn btn-danger btn-sm">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductList;
