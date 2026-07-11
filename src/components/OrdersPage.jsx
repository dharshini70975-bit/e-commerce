import React from 'react';
import { useShop } from '../context/ShopContext';

export default function OrdersPage() {
  const { orders, setView } = useShop();

  return (
    <div className="container orders-layout animate-fade-in">
      <h1 className="orders-title">My Order History</h1>

      {orders.length === 0 ? (
        <div className="glass-panel" style={{ padding: '80px 24px', textAlign: 'center' }}>
          <div className="feature-icon-wrapper" style={{ width: '80px', height: '80px', borderRadius: '50%', color: 'var(--accent-secondary)', marginBottom: '24px' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
              <line x1="2" y1="10" x2="22" y2="10"></line>
              <line x1="12" y1="10" x2="12" y2="21"></line>
            </svg>
          </div>
          <h2 style={{ fontSize: '24px', marginBottom: '12px' }}>No Orders Found</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto 32px' }}>
            You haven't placed any orders with Aura Shop yet. Place your first order by adding items to your cart and completing checkout.
          </p>
          <button className="btn-primary" onClick={() => setView('shop')}>
            Browse Catalog Products
          </button>
        </div>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="glass-panel order-card animate-fade-in">
            {/* Header info */}
            <div className="order-card-header">
              <div>
                <span className="order-id">{order.id}</span>
                <span className="order-date" style={{ marginLeft: '12px' }}>Placed on {order.date}</span>
              </div>
              <span className="order-status">{order.status}</span>
            </div>

            {/* Address summary */}
            <div style={{ marginBottom: '20px', fontSize: '13px', color: 'var(--text-muted)' }}>
              <strong>Ship to:</strong> {order.shippingInfo.firstName} {order.shippingInfo.lastName} • {order.shippingInfo.address}, {order.shippingInfo.city}, {order.shippingInfo.zipCode}, {order.shippingInfo.country}
            </div>

            {/* Purchased items */}
            <div className="order-items-list">
              {order.items.map((item, index) => {
                const price = item.product.discountPrice || item.product.price;
                const optionsStr = [];
                if (item.options.color && item.options.color !== 'Default') optionsStr.push(item.options.color);
                if (item.options.size && item.options.size !== 'Default') optionsStr.push(item.options.size);

                return (
                  <div key={index} className="order-item-row">
                    <span className="order-item-title">
                      {item.product.name} <strong style={{ color: 'var(--text-primary)' }}>x{item.quantity}</strong>
                      {optionsStr.length > 0 && (
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginTop: '2px' }}>
                          Selection: {optionsStr.join(' / ')}
                        </span>
                      )}
                    </span>
                    <span className="order-item-price">${(price * item.quantity).toFixed(2)}</span>
                  </div>
                );
              })}
            </div>

            {/* Calculations breakdown and total */}
            <div className="order-card-footer">
              <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                <span>Subtotal: ${order.summary.subtotal.toFixed(2)}</span>
                {order.summary.shipping > 0 && <span> | Shipping: ${order.summary.shipping.toFixed(2)}</span>}
                <span> | Tax: ${order.summary.tax.toFixed(2)}</span>
              </div>
              <div>
                <span className="order-total-lbl">Total Paid: </span>
                <span className="order-total-price">${order.summary.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
