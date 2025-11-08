import React, { useEffect, useState } from 'react';
import { clearCart, currencyINR, getCart, getOrderHistory, getTrackingInfo, removeItem, saveCart, saveOrder, updateQty } from '../lib/cart';

export default function Order() {
  const [cart, setCart] = useState([]);
  const [form, setForm] = useState({ fullName: '', phone: '', address: '', payment: '' });
  const [showHistory, setShowHistory] = useState(false);
  const [showTracker, setShowTracker] = useState(false);
  const [trackingId, setTrackingId] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);
  const [orderHistory, setOrderHistory] = useState([]);

  useEffect(() => { 
    setCart(getCart()); 
    setOrderHistory(getOrderHistory());
  }, []);

  const itemsTotal = cart.reduce((a, i) => a + i.price * i.quantity, 0);
  const fee = cart.length ? 10 : 0;

  function sync(newCart) { setCart([...newCart]); }

  async function onSubmit(e) {
    e.preventDefault();
    const { fullName, phone, address, payment } = form;
    if (!fullName || !phone || !address || !payment) return alert('Please fill all fields');
    const orderId = 'DFPE-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    
    // Create order object
    const order = {
      orderId,
      customer: { fullName, phone, address },
      payment,
      items: [...cart],
      total: itemsTotal,
      date: new Date().toISOString()
    };
    
    // Save order to backend and history
    await saveOrder(order);
    
    clearCart();
    setCart([]);
    setOrderHistory(getOrderHistory());
    alert(`Order Confirmed!\n\nOrder ID: ${orderId}\nName: ${fullName}\nPhone: ${phone}\nAddress: ${address}\nPayment: ${payment}`);
  }
  
  function trackOrder() {
    if (!trackingId.trim()) {
      alert('Please enter an order ID');
      return;
    }
    
    const tracking = getTrackingInfo(trackingId);
    if (!tracking) {
      setTrackingResult({ error: 'Order not found' });
    } else {
      setTrackingResult(tracking);
    }
  }

  return (
    <div className="container">
      <h1 className="page-title">Your Order</h1>
      
      {/* Order Actions */}
      <div className="order-actions">
        <button className="btn btn-outline" onClick={() => setShowTracker(!showTracker)}>
          {showTracker ? 'Hide Order Tracker' : 'Track Order'}
        </button>
        <button className="btn btn-outline" onClick={() => setShowHistory(!showHistory)}>
          {showHistory ? 'Hide Order History' : 'Recent Orders'}
        </button>
      </div>
      
      {/* Order Tracker */}
      {showTracker && (
        <div className="card order-tracker">
          <h3>Track Your Order</h3>
          <div className="tracker-form">
            <input 
              type="text" 
              placeholder="Enter Order ID (e.g., DFPE-ABC123)" 
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
            />
            <button className="btn btn-primary" onClick={trackOrder}>Track</button>
          </div>
          
          {trackingResult && (
            <div className="tracking-result">
              {trackingResult.error ? (
                <p className="error">{trackingResult.error}</p>
              ) : (
                <div>
                  <p className="tracking-status">Status: <strong>{trackingResult.status}</strong></p>
                  <div className="tracking-timeline">
                    {trackingResult.updates.map((update, index) => (
                      <div key={index} className="timeline-item">
                        <div className="timeline-status">{update.status}</div>
                        <div className="timeline-time">{new Date(update.timestamp).toLocaleString()}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
      
      {/* Order History */}
      {showHistory && (
        <div className="card order-history">
          <h3>Recent Orders</h3>
          {orderHistory.length === 0 ? (
            <p>No recent orders found.</p>
          ) : (
            <div className="history-list">
              {orderHistory.map((order) => (
                <div key={order.orderId} className="history-item">
                  <div className="history-header">
                    <span className="order-id">Order ID: {order.orderId}</span>
                    <span className="order-date">{new Date(order.date).toLocaleDateString()}</span>
                  </div>
                  <div className="history-details">
                    <p>Items: {order.items.length}</p>
                    <p>Total: {currencyINR(order.total)}</p>
                    <p>Payment: {order.payment}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      
      {cart.length === 0 ? (
        <div className="card muted">Your cart is empty. Add items from the <a href="/menu">Your Order</a>.</div>
      ) : (
        <div className="card">
          <div className="cart-scroll">
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Item</th><th>Price (₹)</th><th>Qty</th><th>Subtotal (₹)</th><th></th>
                </tr>
              </thead>
              <tbody>
                {cart.map(item => (
                  <tr key={item.id}>
                    <td>
                      <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
                        {item.img && <img src={item.img} alt="" style={{width:44,height:44,objectFit:'cover',borderRadius:8,border:'1px solid var(--border)'}} />}
                        <span>{item.name}</span>
                      </div>
                    </td>
                    <td>{item.price}</td>
                    <td>
                      <span className="qty-wrap">
                        <button className="qty-btn" onClick={() => sync(updateQty(item.id, -1))}>-</button>
                        <span>{item.quantity}</span>
                        <button className="qty-btn" onClick={() => sync(updateQty(item.id, 1))}>+</button>
                      </span>
                    </td>
                    <td>{item.price * item.quantity}</td>
                    <td><button className="remove-btn" onClick={() => sync(removeItem(item.id))}>Remove</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="cart-summary">
            <div className="summary-line"><span>Items Total</span><span>{currencyINR(itemsTotal)}</span></div>
           
            <div className="summary-line grand"><span>Grand Total</span><span>{currencyINR(itemsTotal )}</span></div>
          </div>
        </div>
      )}

      {cart.length > 0 && (
        <section className="checkout-section card" id="checkoutSection">
          <h2 className="section-title">Pickup Details</h2>
          <form className="form-grid" onSubmit={onSubmit}>
            <label><span>Full Name</span><input type="text" value={form.fullName} onChange={e=>setForm({...form, fullName: e.target.value})} required placeholder="e.g., A. Sharma" /></label>
            <label><span>Phone</span><input type="tel" value={form.phone} onChange={e=>setForm({...form, phone: e.target.value})} required placeholder="e.g., 9876543210" pattern="[0-9]{10}" maxLength="10" /></label>
            <label className="full"><span>Address</span><input type="text" value={form.address} onChange={e=>setForm({...form, address: e.target.value})} required placeholder="ET, HM, MT, Pharmacy" /></label>
            <label><span>Payment</span>
              <select value={form.payment} onChange={e=>setForm({...form, payment: e.target.value})} required>
                <option value="">Select</option>
                <option>UPI</option>
                <option>Card</option>
                <option>Cash on Pickup</option>
              </select>
            </label>
            <div className="form-actions">
              <button type="button" className="btn btn-outline" onClick={() => { sync(clearCart()); }}>Clear Cart</button>
              <button type="submit" className="btn btn-primary">Confirm Order</button>
            </div>
          </form>
          <p className="muted small">By confirming, you agree to be available at the provided address and phone. You will receive an on-screen confirmation number.</p>
        </section>
      )}
    </div>
  );
}


