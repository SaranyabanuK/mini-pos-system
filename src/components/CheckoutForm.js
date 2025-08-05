import { useState } from "react";

function CheckoutForm({ customer, onUpdate, onPlaceOrder }) {
  const [formData, setFormData] = useState(customer);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);
    onUpdate(updated);
    
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onPlaceOrder();
    console.log('Current State',formData);
  };

  return (
    <div>
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Customer Name"
          required
        /><br /><br />
        <input
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone Number"
          required
        /><br /><br />
        <button type="submit">Place Order </button>
      </form>
    </div>
  );
}
export default CheckoutForm;
