import Furjac2 from'../assets/Furjac2.jpeg';
import Highneck from'../assets/Highneck.jpeg';
import Leatherjacket from '../assets/Leatherjacket.jpeg';
import pants from"../assets/pants.jpeg";
import React from 'react';
import {Link} from "react-router-dom";
import "../styles/Clothes.css";
const Clothes = ({addToCart}) => {
  return (
    <div>

      <h1>Lima Store</h1>

      <nav>
        <Link to ="/">Home</Link>
         <Link to ="/Accessoires">Accessoires</Link> 
         <Link to ="/Clothes">Clothes</Link>
          <Link to ="/Cart">Cart</Link>
      </nav>

      <h2>Winter Clothes</h2>

      <div className="product">

        <h3>Furjac2</h3>

        <img src={Furjac2} alt="Furjac2"/>

        <p>110$</p>
<button
            onClick={() =>
              addToCart({ name: "Furjac2", price: 110})
            }
          >
            ADDTOCART
          </button>


      </div>

      <div className="product">

        <h3>Leatherjacket</h3>

        <img src={Leatherjacket} alt="Leatherjacket" />

        <p>30$</p>
<button
            onClick={() =>
              addToCart({ name: "Leatherjacket", price: 30 })
            }
          >
            ADDTOCART
          </button>


      </div>

      <div className="product">

        <h3>Pants</h3>

        <img src={pants} alt="pants" />

        <p>30$</p>
<button
            onClick={() =>
              addToCart({ name: "pants", price: 30 })
            }
          >
            ADDTOCART
          </button>

        
        


      </div>

      <div className="product">

        <h3>Highneck</h3>

        <img src={Highneck} alt="Highneck" />

        <p>15$</p>
<button
            onClick={() =>
              addToCart({ name: "Highneck", price: 15 })
            }
          >
            ADDTOCART
          </button>

      </div>

    </div>
  );
}

export default Clothes;