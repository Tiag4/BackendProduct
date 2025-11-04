import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../service/AppService";

const EditProducts = () => {
  const [form, setForm] = useState({ name: "", price: "", description: "" });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => setForm(res.data));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    api.put(`/products/${id}`, form)
      .then(() => navigate("/products"))
      .catch((err) => console.error("Error updating product:", err));
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold text-green-700 mb-4">Edit Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow-lg">
        <input name="name" value={form.name} placeholder="Name" className="w-full border p-2 rounded" onChange={handleChange} required />
        <input name="price" value={form.price} placeholder="Price" type="number" step="0.01" className="w-full border p-2 rounded" onChange={handleChange} required />
        <textarea name="description" value={form.description} placeholder="Description" className="w-full border p-2 rounded" onChange={handleChange}></textarea>
        <button type="submit" className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600">Update</button>
      </form>
    </div>
  );
};

export default EditProducts;
