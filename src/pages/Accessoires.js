import React from "react";

import Bracelet from "../assets/Bracelet.jpeg";
import GoldEarings from "../assets/GoldEarings.jpeg";
import Sunglasses from "../assets/Sunglasses.jpeg";

import "../styles/Accessories.css";

const Accessories = ({addToCart}) => {
  return (
    <div>

      <h1>Lima Store</h1>

     

      <div className="search">
        <input type="text" placeholder="Search Product" />
        <button>Search</button>
      </div>

      <h2>Accessories</h2>

      <div className="product">

        <div>
          <h3>GoldEarings</h3>
          <img src={GoldEarings} alt="Gold Earings" />
          <p>$25</p>

          <button
            onClick={() =>
              addToCart({ name: "GoldEarings", price: 25 })
            }
          >
            ADDTOCART
          </button>
        </div>

        <div>
          <h3>Sunglasses</h3>
          <img src={Sunglasses} alt="Sunglasses" />
          <p>$18</p>

          <button
            onClick={() =>
              addToCart({ name: "Sunglasses", price: 18 })
            }
          >
            ADDTOCART
          </button>
        </div>

        <div>
          <h3>Bracelet</h3>
          <img src={Bracelet} alt="Bracelet" />
          <p>$12</p>

          <button
            onClick={() =>
              addToCart({ name: "Bracelet", price: 12 })
            }
          >
            ADDTOCART
          </button>
        </div>

      </div>

    </div>
  );
};

export default Accessories;
