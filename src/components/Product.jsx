import { useContext } from "react";
import { cartContext } from "../context/CartContext";

function Product({ product }) {
  let { addToCart } = useContext(cartContext);
  console.log(product);
  return (
    <>
      <h1>this is product</h1>
      <div>
        <p>{product.title}</p>
        <button onClick={() => addToCart(product)}>addToCart</button>
        <hr />
      </div>
    </>
  );
}

export default Product;
