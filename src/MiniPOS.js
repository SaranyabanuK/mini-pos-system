import { useState } from "react";
import "./components/MiniPos.css";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import CheckoutForm from "./components/CheckoutForm";

function MiniPOS() {
  const products = [
    { id: 1, name: "Burger", price: 5 },
    { id: 2, name: "Pizza", price: 8 },
    { id: 3, name: "Pasta", price: 7 }
  ];

  const [cart, setCart] = useState([]);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [customer, setCustomer] = useState({ name: "", phone: "" });

  const addToCart = (product) => {
    setCart((prev) => {
      const item = prev.find((i) => i.id === product.id);
      return item
        ? prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...product, qty: 1 }];
    });
  };

  const updateCustomer = (data) => setCustomer(data);
  const handleOrder = () => setOrderPlaced(true);

  return (
    <div className="pos-container">
      <h1>Mini POS System</h1>
      {!orderPlaced ? (
        <>
          <ProductList products={products} onAdd={addToCart} />
          <Cart cart={cart} />
          {cart.length > 0 && (
            <CheckoutForm customer={customer} onUpdate={updateCustomer} onPlaceOrder={handleOrder} />
         
          )}
          
        </>
      ) : (
        <div style={{ background: "#fff", padding: "20px", borderRadius: "5px" }}>
          <h2>Order Placed Successfully!</h2>
          <p>Customer: {customer.name}</p>
          <p>Phone: {customer.phone}</p>
          <p>Total Items: {cart.reduce((sum, i) => sum + i.qty, 0)}</p>
          <p>Total Amount: ${cart.reduce((sum, i) => sum + i.price * i.qty, 0)}</p>
        </div>
      )}
    </div>
  );
}

export default MiniPOS;
