import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductCard from "./Componentes/ProductCard";
import ProductDetail from "./Componentes/ProductDetail";


function App() {
  return (
   
      <Routes>
        <Route path="/" element={<ProductCard/>} />
        <Route path="/product/:id" element={<ProductDetail/>} />
      </Routes>
    
  );
}

export default App;
