import React, { useState, useMemo, useCallback } from "react";

const CartItem = React.memo(({ item, onUpdate }) => {
  console.log(`Rendering ${item.name}`);
  return (
    <li>
      {item.name} - {item.quantity} × ${item.price}{" "}
      <button onClick={() => onUpdate(item.id)}>+1</button>
    </li>
  );
});

const CartWithMemoAndCallback = () => {
  const [cart, setCart] = useState([
    { id: 1, name: "Apple", price: 10, quantity: 2 },
    { id: 2, name: "Banana", price: 5, quantity: 5 },
  ]);
  const [count, setCount] = useState(0);

  // ✅ Memoized calculation (only when cart changes)
  const totalPrice = useMemo(() => {
    console.log("Recalculating Total (with useMemo)...");
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart]);

  // ✅ Memoized function (so CartItem doesn’t re-render unnecessarily)
  const updateQuantity = useCallback((id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }, []);

  return (
    <div>
      <h2>🛒 Cart With useMemo + useCallback</h2>
      <ul>
        {cart.map((item) => (
          <CartItem key={item.id} item={item} onUpdate={updateQuantity} />
        ))}
      </ul>
      <h3>Total: ${totalPrice}</h3>
      <button onClick={() => setCount(count + 1)}>
        Re-render (count: {count})
      </button>
    </div>
  );
};

export default CartWithMemoAndCallback;
