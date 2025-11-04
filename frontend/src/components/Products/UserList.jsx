import React from "react";

const UserList = ({ users, loading, deleteUser }) => {
  if (loading) {
    return <p className="text-center text-gray-600">Cargando usuarios...</p>;
  }

  if (users.length === 0) {
    return <p className="text-center text-gray-500">No hay usuarios registrados.</p>;
  }

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold text-center mb-4">Lista de Usuarios</h2>
      <table className="w-full border border-gray-300 bg-white rounded-lg shadow">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="text-center">
              <td className="border px-4 py-2">{u.id}</td>
              <td className="border px-4 py-2">{u.email}</td>
              <td className="border px-4 py-2">
                <button
                  onClick={() => deleteUser(u.id)}
                  className="bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;
