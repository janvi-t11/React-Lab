import React from 'react';
import { useApp } from '../context/AppContext';
import './Profile.css';

const Profile = () => {
  const { user, orders } = useApp();

  if (!user) {
    return (
      <div className="profile-page container">
        <h1>Please login to view your profile</h1>
      </div>
    );
  }

  return (
    <div className="profile-page container">
      <h1>My Profile</h1>

      <div className="profile-content">
        <section className="profile-info">
          <h2>Account Information</h2>
          <div className="info-item">
            <span className="label">Name:</span>
            <span>{user.name}</span>
          </div>
          <div className="info-item">
            <span className="label">Email:</span>
            <span>{user.email}</span>
          </div>
        </section>

        <section className="orders-section">
          <h2>Order History</h2>
          {orders.length === 0 ? (
            <p>No orders yet</p>
          ) : (
            <div className="orders-list">
              {orders.map(order => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <h3>Order #{order.id}</h3>
                    <span className={`status ${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="order-date">
                    {new Date(order.date).toLocaleDateString()}
                  </p>
                  <div className="order-items">
                    {order.items.map(item => (
                      <div key={item.id} className="order-item">
                        {item.name} x {item.quantity}
                      </div>
                    ))}
                  </div>
                  <div className="order-details">
                    <p>Delivery: {order.deliveryDate} ({order.deliveryTime})</p>
                    <p>Payment: {order.paymentMethod}</p>
                  </div>
                  <div className="order-total">
                    Total: ${order.total.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Profile;
