import React, { useState } from 'react';
import { useCart } from '../CartContext';
import { Minus, Plus, Trash2, MapPin, CreditCard, ChevronRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_BASE_URL = `${window.location.protocol}//${window.location.hostname}:5050/api`;

const Cart = () => {
  const { cartItems, addToCart, removeFromCart, cartTotal, clearCart } = useCart();
  const [address, setAddress] = useState({ 
    name: 'John Doe', 
    phone: '9876543210', 
    house: 'Plot 42, Sakchi', 
    area: 'Jamshedpur, Jharkhand' 
  });
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderStatus, setOrderStatus] = useState(null); // 'loading', 'success'
  const navigate = useNavigate();

  const handleDecrease = (item) => {
    if (item.qty === 1) {
      removeFromCart(item.id);
    } else {
      addToCart({ ...item, qty: -1 }); // We need to update context to handle exact quantities or just map properly
    }
  };

  const deliveryFee = cartTotal > 0 ? 49 : 0;
  const taxes = cartTotal * 0.05; // 5% GST
  const grandTotal = cartTotal + deliveryFee + taxes;

  const handleCheckout = async () => {
    setOrderStatus('loading');
    try {
      const resp = await axios.post(`${API_BASE_URL}/order`, {
        cart: cartItems,
        total: grandTotal,
        address
      });
      setTimeout(() => {
        setOrderStatus('success');
        clearCart();
      }, 1500);
    } catch (error) {
      console.error(error);
      setOrderStatus(null);
      alert('Error placing order');
    }
  };

  if (orderStatus === 'success') {
    return (
      <div className="container" style={{ padding: '100px 0', textAlign: 'center', minHeight: '60vh' }}>
        <div className="glass fade-in" style={{ maxWidth: '500px', margin: '0 auto', padding: '40px', borderRadius: '20px' }}>
          <div style={{ width: '80px', height: '80px', background: '#48c479', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>Order Confirmed!</h2>
          <p style={{ color: '#B0B0B0', marginBottom: '30px' }}>Your food is being prepared and will be delivered to {address.house}, {address.area} shortly.</p>
          <button className="btn-primary" onClick={() => navigate('/')}>Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container fade-in" style={{ padding: '40px 4%', minHeight: '80vh' }}>
      <h1 className="section-title" style={{ textAlign: 'left', marginBottom: '40px' }}>Checkout</h1>
      
      {cartItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '100px 0' }}>
          <div style={{ display: 'inline-flex', padding: '30px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', marginBottom: '20px' }}>
             <ShoppingCart size={60} color="#B0B0B0" />
          </div>
          <h2>Your cart is empty</h2>
          <p style={{ color: '#B0B0B0', marginTop: '10px', marginBottom: '30px' }}>Looks like you haven't added anything to your cart yet.</p>
          <Link to="/" className="btn-primary">Browse Restaurants</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
          
          <div className="cart-items-section">
            <h3 style={{ marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' }}>Order Details</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {cartItems.map(item => (
                <div key={item.id} className="glass" style={{ display: 'flex', gap: '20px', padding: '15px', borderRadius: '15px', alignItems: 'center' }}>
                  <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '10px' }} />
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '1.1rem' }}>{item.name}</h4>
                    <p style={{ color: '#FFC500', fontWeight: 'bold' }}>₹{item.price}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px', background: 'rgba(0,0,0,0.5)', padding: '5px 10px', borderRadius: '20px' }}>
                     <button onClick={() => removeFromCart(item.id)} style={{ color: '#B0B0B0', background: 'none' }}><Minus size={16} /></button>
                     <span style={{ fontWeight: 'bold' }}>{item.qty}</span>
                     <button onClick={() => addToCart({ ...item, qty: 1 })} style={{ color: '#FFC500', background: 'none' }}><Plus size={16} /></button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} style={{ color: '#e03e3e', background: 'none', padding: '10px' }}>
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginTop: '20px', color: '#FFC500', fontWeight: 'bold' }}>
               Add more items <ChevronRight size={16} />
            </Link>
          </div>

          <div className="cart-summary-section">
            <div className="glass" style={{ padding: '30px', borderRadius: '20px', position: 'sticky', top: '100px' }}>
              
              <h3 style={{ marginBottom: '20px' }}>Delivery Info</h3>
              <div style={{ display: 'flex', gap: '15px', padding: '15px', background: 'rgba(0,0,0,0.3)', borderRadius: '10px', marginBottom: '30px' }}>
                <MapPin size={24} color="#FFC500" />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span style={{ fontWeight: 'bold' }}>Delivery To</span>
                    <button onClick={() => setIsEditingAddress(!isEditingAddress)} style={{ color: '#FFC500', fontSize: '0.9rem', background: 'none' }}>{isEditingAddress ? 'Save' : 'Change'}</button>
                  </div>
                  {isEditingAddress ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <input type="text" value={address.name} onChange={e => setAddress({...address, name: e.target.value})} placeholder="Name" style={{ width: '100%', background: 'transparent', border: '1px solid #FFC500', color: '#fff', padding: '5px', borderRadius: '5px' }} />
                      <input type="text" value={address.phone} onChange={e => setAddress({...address, phone: e.target.value})} placeholder="Phone" style={{ width: '100%', background: 'transparent', border: '1px solid #FFC500', color: '#fff', padding: '5px', borderRadius: '5px' }} />
                      <input type="text" value={address.house} onChange={e => setAddress({...address, house: e.target.value})} placeholder="House / Flat No" style={{ width: '100%', background: 'transparent', border: '1px solid #FFC500', color: '#fff', padding: '5px', borderRadius: '5px' }} />
                      <input type="text" value={address.area} onChange={e => setAddress({...address, area: e.target.value})} placeholder="Area / Street" style={{ width: '100%', background: 'transparent', border: '1px solid #FFC500', color: '#fff', padding: '5px', borderRadius: '5px' }} />
                    </div>
                  ) : (
                    <div style={{ color: '#B0B0B0', fontSize: '0.9rem' }}>
                      <p style={{ fontWeight: 'bold', color: '#fff' }}>{address.name} • {address.phone}</p>
                      <p>{address.house}, {address.area}</p>
                    </div>
                  )}
                </div>
              </div>

              <h3 style={{ marginBottom: '20px' }}>Bill Details</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px', color: '#B0B0B0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Item Total</span>
                  <span style={{ color: '#fff' }}>₹{cartTotal.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Delivery Fee</span>
                  <span style={{ color: '#fff' }}>₹{deliveryFee.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Taxes (5%)</span>
                  <span style={{ color: '#fff' }}>₹{taxes.toFixed(2)}</span>
                </div>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '15px', display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>
                  <span>To Pay</span>
                  <span style={{ color: '#FFC500' }}>₹{grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <h3 style={{ marginBottom: '20px' }}>Payment Method</h3>
              <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
                 <button onClick={() => setPaymentMethod('card')} className="glass" style={{ flex: 1, padding: '15px', borderRadius: '10px', border: paymentMethod === 'card' ? '2px solid #FFC500' : '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', color: '#fff' }}>
                    <CreditCard size={24} color={paymentMethod === 'card' ? '#FFC500' : '#B0B0B0'} />
                    <span>Card</span>
                 </button>
                 <button onClick={() => setPaymentMethod('cod')} className="glass" style={{ flex: 1, padding: '15px', borderRadius: '10px', border: paymentMethod === 'cod' ? '2px solid #FFC500' : '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', color: '#fff' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: paymentMethod === 'cod' ? '#FFC500' : '#B0B0B0' }}>₹</div>
                    <span>C.O.D</span>
                 </button>
              </div>

              <button 
                onClick={handleCheckout} 
                className="btn-primary" 
                style={{ width: '100%', padding: '18px', fontSize: '1.1rem', display: 'flex', justifyContent: 'center', gap: '10px', alignItems: 'center' }}
                disabled={orderStatus === 'loading'}
              >
                {orderStatus === 'loading' ? 'Processing...' : `Place Order • ₹${grandTotal.toFixed(0)}`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
