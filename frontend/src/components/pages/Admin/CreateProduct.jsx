import React, { useState } from "react";
import axios from "axios";

const CreateProduct = () => {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    imageUrl: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/admin/products/create",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Product Created!");
      window.location.href = "/admin/products";

    } catch (error) {
      alert(error.response?.data?.message || "Failed to create product");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Create Product</h1>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} /> <br />
        <input name="price" placeholder="Price" onChange={handleChange} /> <br />
        <input name="category" placeholder="Category" onChange={handleChange} /> <br />
        <input name="imageUrl" placeholder="Image URL" onChange={handleChange} /> <br />

        <button type="submit">Create</button>
      </form>
    </div>
  );
};

export default CreateProduct;
