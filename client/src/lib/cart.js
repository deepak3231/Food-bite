const STORAGE_KEY = 'dfpe_cart_v1';
const ORDERS_KEY = 'dfpe_orders_v1';
const TRACKING_KEY = 'dfpe_tracking_v1';

export function getCart() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; }
}

export function saveCart(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export async function saveOrder(order) {
  // Save to backend
  try {
    const backendOrder = {
      customerName: order.customer.fullName,
      customerPhone: order.customer.phone,
      deliveryAddress: order.customer.address,
      payment: order.payment,
      items: order.items.map(item => ({
        productId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      totalAmount: order.total,
      status: 'pending'
    };
    
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(backendOrder)
    });
    
    if (response.ok) {
      const savedOrder = await response.json();
      console.log('Order saved to backend:', savedOrder);
    }
  } catch (error) {
    console.error('Failed to save order to backend:', error);
  }
  
  // Also save to localStorage for local history
  const orders = getOrderHistory();
  orders.unshift(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders.slice(0, 10)));
  
  // Save tracking information
  const trackingInfo = getTrackingInfo();
  trackingInfo[order.orderId] = {
    status: 'Confirmed',
    timestamp: new Date().toISOString(),
    updates: [
      { status: 'Order Placed', timestamp: new Date().toISOString() }
    ]
  };
  localStorage.setItem(TRACKING_KEY, JSON.stringify(trackingInfo));
  
  return order;
}

export function getOrderHistory() {
  try { return JSON.parse(localStorage.getItem(ORDERS_KEY)) || []; } catch { return []; }
}

export function getTrackingInfo(orderId) {
  try { 
    const allTracking = JSON.parse(localStorage.getItem(TRACKING_KEY)) || {};
    return orderId ? allTracking[orderId] : allTracking;
  } catch { 
    return orderId ? null : {}; 
  }
}

export function currencyINR(value) {
  return `₹${Number(value).toLocaleString('en-IN')}`;
}

export function addItem({ id, name, price, img }) {
  const cart = getCart();
  const existing = cart.find(i => i.id === id);
  if (existing) existing.quantity += 1; else cart.push({ id, name, price, img, quantity: 1 });
  saveCart(cart);
  return cart;
}

export function updateQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return cart;
  item.quantity = Math.max(1, item.quantity + delta);
  saveCart(cart);
  return cart;
}

export function removeItem(id) {
  const cart = getCart();
  const idx = cart.findIndex(i => i.id === id);
  if (idx !== -1) cart.splice(idx, 1);
  saveCart(cart);
  return cart;
}

export function clearCart() {
  saveCart([]);
  return [];
}


