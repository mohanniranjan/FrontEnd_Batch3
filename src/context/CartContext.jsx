import { createContext, useEffect, useState } from "react";
import Product from "../components/Product";
import axios from "axios";

// fetch("url",{
//     method:"POST",
//     body:JSON.stringify(formData),
//     headers:{"Content-Type":"application/json"}
// })

export const cartContext = createContext();

export function CartProvider({ children }) {
  let [products, setProducts] = useState([]);
  let [cart, setCart] = useState([]);

  useEffect(() => {
    getData();
  }, []);
  async function getData() {
    const formData = {
      category: "smaple product",
      description:
        "95%Cotton,5%Spandex, Features: Casual, Short Sleeve, Letter Print,V-Neck,Fashion Tees, The fabric is soft and has some stretch., Occasion: Casual/Office/Beach/School/Home/Street. Season: Spring,Summer,Autumn,Winter.",
      id: 20,
      image: "https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_t.png",
      price: 12.99,
      rating: { rate: 3.6, count: 145 },
      title: "smaple product",
    };
    let res = await axios.get("https://fakestoreapi.com/products");
    console.log("----------------",res.data,"-----------------------")
    let data = await res.data;
    setProducts(data);
  }
  function addToCart(product) {
    setCart([...cart, product]);
  }
  function removeFromCart(id) {
    let filteredCart = cart.filter((p) => {
      if (p.id != id) {
        return p;
      }
    });
    setCart(filteredCart);
  }

  return (
    <cartContext.Provider value={{ products, cart, addToCart, removeFromCart }}>
      {children}
    </cartContext.Provider>
  );
}
