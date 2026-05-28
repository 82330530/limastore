import React from "react";

import "../styles/Cart.css";

const Cart = ({ cart }) => {

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div>

      <h1>🛒 Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        cart.map((item, index) => {
          return (
            <div key={index} className="product">
              <h3>{item.name}</h3>
              <p>${item.price}</p>
            </div>
          );
        })
      )}

      <h2>Total: {total}</h2>

    </div>
  );
};

export default Cart;