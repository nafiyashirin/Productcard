import React from "react";
import { Link } from "react-router-dom";
import product1 from "../assets/High.jpg";
import product2 from "../assets/OIP.jpg";
import product3 from "../assets/Lipstick.jpg";
import "./Style.css";

const products = [
  { id: 1, name: "Highlighter", price: 600, image: product1 },
  { id: 2, name: "Eyeliner", price: 150, image: product2 },
  { id: 3, name: "Lipstick", price: 1200, image: product3 },
];

function ProductCard() {
  return (
    <div className="container d-flex gap-3">
      {products.map((p) => (
        <Link
          to={`/product/${p.id}`}
          key={p.id}
          className="shoppingcard bg-secondary text-white text-decoration-none p-2"
        >
          <img src={p.image} alt={p.name} width="200px" />
          <p className="contnt">Product Name: {p.name}</p>
          <p className="contnt">Price: ₹{p.price}</p>
        </Link>
      ))}
    </div>
  );
}

export default ProductCard;
