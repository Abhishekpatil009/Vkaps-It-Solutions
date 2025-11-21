import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    imageUrl: ""
  });

  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  // Axios config
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  useEffect(() => {
    loadProduct();
  }, []);

  const loadProduct = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/users/productid/${id}`,
        config
      );

      setForm(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      alert("Error loading product");
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/admin/products/edit/${id}`,
        {
          ...form,
          price: Number(form.price),
        },
        config
      );

      alert("Product Updated Successfully!");

      // 🔥 Redirect after update
      navigate("/admin/products");

    } catch (err) {
      console.error(err);
      alert("Error updating product");
    }
  };

  if (loading) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Edit Product</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
        />
        <br />

        <input
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
        />
        <br />

        <input
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
        />
        <br />

        <input
          name="imageUrl"
          placeholder="Image URL"
          value={form.imageUrl}
          onChange={handleChange}
        />
        <br />

        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default EditProduct;
