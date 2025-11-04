import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../service/AppService";

const AddProducts = () => {
  const [form, setForm] = useState({ name: "", price: "", description: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    api.post("/products", form)
      .then(() => navigate("/products"))
      .catch((err) => console.error("Error adding product:", err));
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold text-green-700 mb-4">Add Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow-lg">
        <input name="name" placeholder="Name" className="w-full border p-2 rounded" onChange={handleChange} required />
        <input name="price" placeholder="Price" type="number" step="0.01" className="w-full border p-2 rounded" onChange={handleChange} required />
        <textarea name="description" placeholder="Description" className="w-full border p-2 rounded" onChange={handleChange}></textarea>
        <button type="submit" className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600">Save</button>
      </form>
    </div>
  );
};

export default AddProducts;
