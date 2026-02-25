import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Checkout.css';

const Checkout = () => {
  const { cart, placeOrder, user } = useApp();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    address: '',
    deliveryDate: '',
    deliveryTime: '',
    paymentMethod: 'card',
    cardNumber: '',
    notes: ''
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0) + 5;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/auth');
      return;
    }
    placeOrder(formData);
    navigate('/profile');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-page container">
        <h1>Checkout</h1>
        <p>Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="checkout-page container">
      <h1>Checkout</h1>

      <div className="checkout-content">
        <form onSubmit={handleSubmit} className="checkout-form">
          <section className="form-section">
            <h2>Delivery Details</h2>
            <input
              type="text"
              name="address"
              placeholder="Delivery Address"
              value={formData.address}
              onChange={handleChange}
              required
            />
            <div className="form-row">
              <input
                type="date"
                name="deliveryDate"
                value={formData.deliveryDate}
                onChange={handleChange}
                required
              />
              <select name="deliveryTime" value={formData.deliveryTime} onChange={handleChange} required>
                <option value="">Select Time</option>
                <option value="9-12">9 AM - 12 PM</option>
                <option value="12-3">12 PM - 3 PM</option>
                <option value="3-6">3 PM - 6 PM</option>
                <option value="6-9">6 PM - 9 PM</option>
              </select>
            </div>
          </section>

          <section className="form-section">
            <h2>Payment Method</h2>
            <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}>
              <option value="card">Credit/Debit Card</option>
              <option value="cod">Cash on Delivery</option>
              <option value="upi">UPI</option>
            </select>
            {formData.paymentMethod === 'card' && (
              <input
                type="text"
                name="cardNumber"
                placeholder="Card Number"
                value={formData.cardNumber}
                onChange={handleChange}
                required
              />
            )}
          </section>

          <section className="form-section">
            <h2>Additional Notes</h2>
            <textarea
              name="notes"
              placeholder="Any special instructions..."
              value={formData.notes}
              onChange={handleChange}
              rows="3"
            />
          </section>

          <button type="submit" className="btn-place-order">
            Place Order - ${total.toFixed(2)}
          </button>
        </form>

        <div className="order-summary">
          <h2>Order Summary</h2>
          {cart.map(item => (
            <div key={item.id} className="summary-item">
              <span>{item.name} x {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="summary-total">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
