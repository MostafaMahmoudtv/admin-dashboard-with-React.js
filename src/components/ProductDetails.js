import React, { useState, useEffect } from "react";
import { useParams } from "react-router";
import "bootstrap/dist/css/bootstrap.min.css"; // استدعاء bootstrap

const ProductDetails = () => {
  const [product, setProduct] = useState(null);
  let { id } = useParams();

  useEffect(() => {
    fetch(`http://localhost:5000/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error("Error fetching product:", err));
  }, [id]);

  return (
    <div className="container my-5">
      {product && (
        <div className="card shadow-lg border-0 rounded-3 p-4 text-center">
          <h1 className="card-title mb-4 text-dark">{product.title}</h1>

          <img
            src={product.image}
            alt={product.title}
            className="card-img-top mx-auto d-block mb-4"
            style={{ maxWidth: "250px", borderRadius: "10px" }}
          />

          <h3 className="text-success fw-bold mb-3">${product.price}</h3>

          <p className="card-text text-muted text-justify">
            {product.description}
          </p>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
