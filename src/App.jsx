import PLANTS from "./data.js";
import { useState } from "react";
import PlantsGrid from "./plants/PlantsGrid.jsx";
import Cart from "./cart/Cart.jsx";
import "./index.css";


export default function App() {
  const [cartList, setCartList] = useState([]);


  function addToCart(plant) {
    setCartList((currentCart) => {      
      // currentCart is the array right now
      const found = currentCart.find(item => item.id === plant.id);

      // if (found){
      //   found.quantity+=1;
      //   return [...currentCart];
      // }
      if (found) {
        return currentCart.map(item => {
          if (item.id === plant.id) {
            return {
              ...item,
              quantity: item.quantity + 1
            };
          }
          return item;
        });
      }
      else{
        let newCart = [...currentCart];
        newCart.push({
          ...plant,
          quantity: 1
        });
        return newCart;
      }
    });
  }

  function increaseQuantity(plant){
    setCartList((currentCart) => {   
      return currentCart.map(item => {
        if (item.id === plant.id) {
          return {
            ...item,
            quantity: item.quantity + 1
          };
        }
        return item;
      });
    });
  }

  function decreaseQuantity(plant) {
    setCartList((currentCart) => {
      const found = currentCart.find(item => item.id === plant.id);

      if (found.quantity > 1) {
        // use map
        return currentCart.map(item => {
          if (item.id === plant.id) {
            return {
              ...item,
              quantity: item.quantity - 1
            };
          }
          return item;
        });
      } else {
        // use filter
        return currentCart.filter(item => item.id !== plant.id);
      }

    });
  }

  return <>
    <header>
      Proper Plants Header
    </header>
    <main>
      <PlantsGrid 
        plants = {PLANTS}  
        addToCart={addToCart}
      />
      <Cart 
        cart = {cartList}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
      />
    </main>
  </>;
}
