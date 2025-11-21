import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users/products");
      setProducts(res.data);
    } catch (error) {
      console.log("Error fetching products", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>All Products</h1>

      {products.length === 0 ? (
        <p>No products found</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {products.map((product) => (
            <Link
              key={product._id}
              to={`/product/${product._id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div
                style={{
                  border: "1px solid #ddd",
                  padding: "15px",
                  width: "250px",
                  borderRadius: "8px",
                }}
              >
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  style={{
                    width: "100%",
                    height: "150px",
                    objectFit: "cover",
                    borderRadius: "5px",
                  }}
                />
                <h3>{product.name}</h3>
                <p>₹{product.price}</p>
                <p>Category: {product.category}</p>
                <p>{product.inStock ? "In Stock" : "Out Of Stock"}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
