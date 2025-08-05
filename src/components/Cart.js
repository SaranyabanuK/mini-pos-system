function Cart({ cart }) {
  return (
    <div className="cart">
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <li key={item.id}>
              {item.name} x {item.qty} = ${item.price * item.qty}
            </li>
          ))}
        </ul>
      )}
      <h3>Total: ${cart.reduce((sum, i) => sum + i.price * i.qty, 0)}</h3>
    </div>
  );
}
export default Cart;
