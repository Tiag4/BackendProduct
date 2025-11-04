import React, { useState } from "react";
import axios from "axios";

const AddUser = ({ setUsers, users }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validaciones básicas
    if (!email || !password) {
      alert("Por favor completa todos los campos.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://127.0.0.1:5000/signup", {
        email,
        password,
      });

      const nuevoUsuario = {
        id: res.data.id,
        email: res.data.email,
      };

      setUsers([...users, nuevoUsuario]);
      setEmail("");
      setPassword("");
      alert("Usuario registrado correctamente ✅");
    } catch (err) {
      console.error("Error al crear usuario:", err);
      alert("❌ Error al registrar usuario. Verifica el servidor o los datos.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6">
      <div className="flex flex-col justify-center items-center sm:flex-row sm:justify-evenly">
        <div className="mb-2">
          <input
            className="px-3 py-1 rounded-full border border-gray-600"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            type="email"
            placeholder="Email"
          />
        </div>
        <div className="mb-2">
          <input
            className="px-3 py-1 rounded-full border border-gray-600"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            type="password"
            placeholder="Password"
          />
        </div>
        <div className="mb-2">
          <button
            type="submit"
            disabled={loading}
            className={`py-1 px-3 rounded-full text-white ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-700"
            }`}
          >
            {loading ? "Cargando..." : "Registrar"}
          </button>
        </div>
      </div>
    </form>
  );
};

export default AddUser;
