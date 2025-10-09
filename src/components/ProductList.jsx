import { useContext, useEffect, useState } from "react";
import Product from "./Product";
import { cartContext } from "../context/CartContext";
import Cart from "./Cart";

function ProductList() {
  let { products } = useContext(cartContext);
  let [count, setCount] = useState(0);
  // let [products,setProducts]=useState([])
  let [d, setD] = useState(5);
  //     useEffect(()=>{
  //         getData()

  //     },[])
  // async function getData() {

  //    let res= await fetch("https://fakestoreapi.com/products")
  //    let data=await res.json()
  //    console.log(data)
  //    setProducts(data)

  // }
  return (
    <>
      <h1>
        this is productlist : {count} {d}
      </h1>
      <button onClick={() => setCount(count++)}>inc</button>
      <button onClick={() => setD(d--)}>dec</button>

      {products.map((product) => {
        return <Product product={product} />;
      })}

      <hr />
      <Cart></Cart>
      
    </>
  );
}

export default ProductList;
