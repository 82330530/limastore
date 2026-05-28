import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Accessories from "./pages/Accessoires";
import Clothes from "./pages/Clothes";
import NavBar from "./components/NavBar";
import Cart from "./pages/Cart";
 function App() {
  const [cart, setCart] = useState([]);
 
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <Router>
      <NavBar/>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/Accessories"
          element={<Accessories addToCart={addToCart} />}
        />

        <Route
          path="/Clothes"
          element={<Clothes addToCart={addToCart} />}
        />

        <Route
          path="/Cart"
          element={<Cart cart={cart} />}
        />

      </Routes>
    </Router>
  );
}
export default App;