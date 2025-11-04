import React, { useEffect, useState } from "react";
import axios from "axios";
import UserList from "./UserList";
import AddUser from "./AddUser";

const HomeU = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cargar lista de usuarios al iniciar
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/users");
        setUsers(response.data);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Eliminar usuario
  const deleteUser = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/users/${id}`);
      setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  return (
    <div className="max-w-xl pb-8 mx-auto px-5 bg-slate-100">
      <h2 className="text-2xl font-bold text-center text-blue-600 my-4">Users</h2>

      {/* Mostrar cargando */}
      {loading ? (
        <p className="text-center text-gray-500">Loading users...</p>
      ) : (
        <>
          <UserList users={users} deleteUser={deleteUser} />
          <AddUser users={users} setUsers={setUsers} />
        </>
      )}
    </div>
  );
};

export default HomeU;
