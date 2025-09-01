import React from "react";
import { useParams, Link } from "react-router-dom";
import product1 from "../assets/High.jpg";
import product2 from "../assets/OIP.jpg";
import product3 from "../assets/Lipstick.jpg";

const products = [
  { id: 1, name: "Highlighter", price: 600, description: "Glowy face highlighter", image: product1 },
  { id: 2, name: "Eyeliner", price: 150, description: "Long-lasting eyeliner", image: product2 },
  { id: 3, name: "Lipstick", price: 1200, description: "Matte finish lipstick", image: product3 },
];

function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="container">
        <h2>Product not found</h2>
        
      </div>
    );
  }

  return (
    <div className="container">
      
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} width="300px" />
      <p><strong>Price:</strong> ₹{product.price}</p>
      <p><strong>Description:</strong> {product.description}</p>
    </div>
  );
}

export default ProductDetail;
