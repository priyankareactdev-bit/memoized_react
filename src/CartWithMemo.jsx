import React, { useState, useMemo } from "react";

const CartWithMemo = () => {
  const [cart, setCart] = useState([
    { id: 1, name: "Apple", price: 10, quantity: 2 },
    { id: 2, name: "Banana", price: 5, quantity: 5 },
  ]);
  const [count, setCount] = useState(0);

  // ✅ Memoized calculation
  const totalPrice = useMemo(() => {
    console.log("Recalculating Total (with useMemo)...");
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart]);

  return (
    <div>
      <h2>🛒 Cart With useMemo</h2>
      <ul>
        {cart.map((item) => (
          <li key={item.id}>
            {item.name} - {item.quantity} × ${item.price}
          </li>
        ))}
      </ul>
      <h3>Total: ${totalPrice}</h3>
      <button onClick={() => setCount(count + 1)}>
        Re-render (count: {count})
      </button>
    </div>
  );
};

export default CartWithMemo;
