import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/users/productid/${id}`);
      setProduct(res.data);
    } catch (error) {
      console.log("Error fetching product details", error);
    }
  };

  if (!product) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          width: "100%",
          textAlign: "center",
        }}
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          style={{
            width: "100%",
            objectFit: "cover",
            borderRadius: "10px",
          }}
        />

        <h1>{product.name}</h1>
        <h2>₹{product.price}</h2>
        <p>Category: {product.category}</p>
        <p>{product.inStock ? "In Stock" : "Out of stock"}</p>
        <p>Created At: {new Date(product.createdAt).toLocaleString()}</p>
      </div>
    </div>
  );
};

export default ProductDetails;
