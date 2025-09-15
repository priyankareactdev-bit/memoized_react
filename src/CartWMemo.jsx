import React, { useState } from "react";

const CartWMemo = () => {
  const [cart, setCart] = useState([
    { id: 1, name: "Apple", price: 10, quantity: 2 },
    { id: 2, name: "Banana", price: 5, quantity: 5 },
  ]);
  const [count, setCount] = useState(0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  console.log("total price recalculating", totalPrice);

  return (
    <div>
      <ul>
        {cart.map((product) => {
          return (
            <li key={product.id}>
              {product.name}-{product.quantity}*{product.price}
            </li>
          );
        })}
      </ul>
      <button type="submit" onClick={() => setCount(count + 1)}>
        {`rerender ${count}`}
      </button>
    </div>
  );
};

export default CartWMemo;
