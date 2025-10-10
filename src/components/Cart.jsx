import { useContext } from "react";
import { cartContext } from "../context/CartContext";

function Cart() {
  let { cart, removeFromCart } = useContext(cartContext);
  console.log(cart);
  return (
    <>
      <h1>this is cart component</h1>

      {cart.length > 0 &&
        cart.map((p) => {
          return (
            <div>
              <p>{p.title}</p>
              <button onClick={() => removeFromCart(p.id)}>remove</button>
            </div>
          );
        })}
    </>
  );
}
export default Cart;
