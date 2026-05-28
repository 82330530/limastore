import React, { useState } from "react";

import  "../styles/Home.css";
const Home = () => {
  const [search, setSearch] = useState("");
  const products = [
    "GoldEarings",
    "Sunglasses",
    "Bracelet",
    "Furjack2",
    "Leatherjacket",
    "Highneck", ];

  const filtered = products.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <h1>Lima Store</h1>
     
      <input type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}/>
  
      <div>
        {search && filtered.length === 0 && (
          <p>No product found</p>
        )}

        {filtered.map((item, index) => (
          <div key={index} className="product">
            <h3>{item}</h3>
            <button onClick={() => alert("Added to cart")}>
              Add To Cart
            </button>
          </div>
        ))}
      </div>

      <h2>Welcome To Lima Store</h2>

    </div>
  );
};

export default Home;