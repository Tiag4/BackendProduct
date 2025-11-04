import React from 'react';
import { Routes, Route, Link, useLocation } from "react-router-dom";

// 🧍‍♂️ Users
import HomeU from './components/Users/HomeU';
import EditUser from './components/Users/EditUser';
import AddUser from './components/Users/AddUser';

// 📦 Products
import HomeP from './components/Products/HomeP';
import EditProducts from './components/Products/EditProducts';
import AddProducts from './components/Products/AddProducts';
import ProductList from './components/Products/ProductList';    

const App = () => {
  const location = useLocation();

  return (
    <>
      {/* Título principal */}
      <blockquote className="text-2xl font-semibold italic text-center text-blue-500 my-10">
        <span className="mx-2 before:block before:absolute before:-inset-1 before:-skew-y-3 before:bg-pink-400 relative inline-block">
          <span className="relative text-white">CRUD App</span>
        </span>
        {" "}with React Hooks
      </blockquote>

      {/* Menú de navegación */}
      <nav className="flex justify-center mb-8">
        <div className="bg-white shadow-lg rounded-lg p-4">
          <ul className="flex space-x-6">
            <li>
              <Link
                to="/users"
                className={`px-4 py-2 rounded-md font-medium transition-colors duration-200 ${
                  location.pathname.startsWith('/users')
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-700 hover:bg-blue-100 hover:text-blue-600'
                }`}
              >
                👥 Users
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                className={`px-4 py-2 rounded-md font-medium transition-colors duration-200 ${
                  location.pathname.startsWith('/products')
                    ? 'bg-green-500 text-white'
                    : 'text-gray-700 hover:bg-green-100 hover:text-green-600'
                }`}
              >
                📦 Products
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Rutas */}
      <Routes>
        {/* USERS */}
        <Route path="/users" element={<HomeU />} />
        <Route path="/users/create" element={<AddUser />} />
        <Route path="/users/edit/:id" element={<EditUser />} />

        {/* PRODUCTS */}
        <Route path="/products" element={<HomeP />} />
        <Route path="/products/create" element={<AddProducts />} />
        <Route path="/products/edit/:id" element={<EditProducts />} />

        {/* Ruta por defecto */}
        <Route
          path="*"
          element={
            <div className="text-center mt-20 text-gray-500">
              <h2 className="text-2xl font-semibold">Selecciona una sección 👇</h2>
              <p>Usa el menú de arriba para navegar entre <strong>Users</strong> y <strong>Products</strong>.</p>
            </div>
          }
        />
      </Routes>
    </>
  );
};

export default App;
