import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../AuthContext';
import { CheckCircle2, Clock, MapPin, ReceiptText } from 'lucide-react';
import { Navigate } from 'react-router-dom';

const API_BASE_URL = `${window.location.protocol}//${window.location.hostname}:5050/api`;

const Dashboard = () => {
  const { user, token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token || user?.role !== 'restaurant') return;

    const fetchOrders = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/orders`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(response.data);
      } catch (err) {
        setError('Failed to fetch strictly authorized orders.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [token, user]);

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await axios.put(`${API_BASE_URL}/orders/${orderId}/status`, 
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // Update local state
      setOrders(orders.map(o => o._id === orderId ? { ...o, orderStatus: newStatus } : o));
    } catch (err) {
      alert('Failed to update status');
    }
  };

  if (!user || user.role !== 'restaurant') {
     return <Navigate to="/" />;
  }

  if (loading) return <div className="container" style={{paddingTop: '120px', textAlign: 'center'}}><h2>Loading Dashboard...</h2></div>;

  return (
    <div className="container" style={{ paddingTop: '80px', minHeight: '80vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
         <h1 style={{ fontSize: '2.5rem', color: 'var(--primary)' }}>Restaurant Orders Dashboard</h1>
         <span className="glass" style={{ padding: '10px 20px', borderRadius: '20px', color: '#48c479', fontWeight: 'bold' }}>
            Live Sync Active
         </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
         <div className="glass" style={{ padding: '25px', borderRadius: '15px', textAlign: 'center', borderBottom: '4px solid #48c479' }}>
            <p style={{ color: '#B0B0B0', fontSize: '0.9rem', marginBottom: '8px' }}>Total Sales</p>
            <h2 style={{ fontSize: '2.2rem', color: '#fff', fontWeight: '800' }}>₹{orders.reduce((acc, o) => acc + o.totalAmount, 0).toLocaleString()}</h2>
         </div>
         <div className="glass" style={{ padding: '25px', borderRadius: '15px', textAlign: 'center', borderBottom: '4px solid var(--primary)' }}>
            <p style={{ color: '#B0B0B0', fontSize: '0.9rem', marginBottom: '8px' }}>Active Orders</p>
            <h2 style={{ fontSize: '2.2rem', color: '#fff', fontWeight: '800' }}>{orders.filter(o => o.orderStatus !== 'Delivered').length}</h2>
         </div>
         <div className="glass" style={{ padding: '25px', borderRadius: '15px', textAlign: 'center', borderBottom: '4px solid #3b82f6' }}>
            <p style={{ color: '#B0B0B0', fontSize: '0.9rem', marginBottom: '8px' }}>Total Customers</p>
            <h2 style={{ fontSize: '2.2rem', color: '#fff', fontWeight: '800' }}>{new Set(orders.map(o => o.deliveryAddress?.phone)).size}</h2>
         </div>
         <div className="glass" style={{ padding: '25px', borderRadius: '15px', textAlign: 'center', borderBottom: '4px solid #e03e3e' }}>
            <p style={{ color: '#B0B0B0', fontSize: '0.9rem', marginBottom: '8px' }}>Pending Payment</p>
            <h2 style={{ fontSize: '2.2rem', color: '#fff', fontWeight: '800' }}>{orders.filter(o => o.orderStatus === 'Pending').length}</h2>
         </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '30px', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '5px' }}>Recent Orders History</h2>
          {orders.length === 0 ? (
             <div className="glass" style={{ padding: '60px', textAlign: 'center', borderRadius: '15px' }}>
                <ReceiptText size={64} color="#B0B0B0" style={{ margin: '0 auto 20px' }} />
                <h2 style={{ color: '#B0B0B0' }}>Waiting for your first order...</h2>
             </div>
          ) : (
             orders.map(order => (
               <div key={order._id} className="glass" style={{ padding: '25px', borderRadius: '15px', transition: 'transform 0.3s', borderLeft: order.orderStatus === 'Pending' ? '4px solid var(--primary)' : '4px solid #48c479' }} onMouseOver={e => e.currentTarget.style.transform='translateY(-5px)'} onMouseOut={e => e.currentTarget.style.transform='none'}>
                  {/* Order content already there, just mapping properly */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '15px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '15px', marginBottom: '15px' }}>
                     <div>
                       <h3 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>Order #{order._id.substring(order._id.length - 8).toUpperCase()}</h3>
                       <span style={{ color: '#B0B0B0', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '5px' }}><Clock size={16} /> {new Date(order.createdAt).toLocaleString()}</span>
                     </div>
                     <div style={{ textAlign: 'right' }}>
                       <div style={{ background: order.orderStatus === 'Pending' ? 'rgba(255,197,0,0.2)' : (order.orderStatus === 'Preparing' ? 'rgba(59,130,246,0.2)' : 'rgba(72,196,121,0.2)'), color: order.orderStatus === 'Pending' ? '#FFC500' : (order.orderStatus === 'Preparing' ? '#3b82f6' : '#48c479'), padding: '5px 15px', borderRadius: '20px', fontWeight: 'bold', display: 'inline-block', fontSize: '0.85rem' }}>
                          {order.orderStatus.toUpperCase()}
                       </div>
                     </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px' }}>
                     <div style={{ flex: '1 1 300px' }}>
                        <h4 style={{ color: 'var(--primary)', marginBottom: '10px', fontSize: '0.9rem', textTransform: 'uppercase' }}>Items:</h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                          {order.items.map((item, idx) => (
                             <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '8px', fontSize: '0.95rem' }}>
                               <span><span style={{ color: '#FFC500', fontWeight: 'bold' }}>{item.quantity}x</span> {item.name}</span>
                               <span style={{ fontWeight: '600' }}>₹{item.price * item.quantity}</span>
                             </li>
                          ))}
                        </ul>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px', fontWeight: 'bold', fontSize: '1.2rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '10px' }}>
                           <span>Total Revenue:</span>
                           <span style={{ color: '#48c479' }}>₹{order.totalAmount}</span>
                        </div>
                     </div>

                     <div style={{ flex: '1 1 250px', background: 'rgba(255,197,0,0.02)', padding: '20px', borderRadius: '15px', border: '1px solid rgba(255,197,0,0.1)' }}>
                        <h4 style={{ color: 'var(--primary)', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', textTransform: 'uppercase' }}><MapPin size={18} /> Delivery Location</h4>
                        {order.deliveryAddress ? (
                          <div style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                             <p style={{ fontWeight: 'bold', color: '#fff', fontSize: '1.1rem', marginBottom: '5px' }}>{order.deliveryAddress.name}</p>
                             <p style={{ color: '#B0B0B0' }}>{order.deliveryAddress.house}</p>
                             <p style={{ color: '#B0B0B0' }}>{order.deliveryAddress.area}</p>
                             <p style={{ marginTop: '15px', color: '#fff', background: 'rgba(255,255,255,0.05)', padding: '8px', borderRadius: '5px', display: 'inline-block' }}>📞 {order.deliveryAddress.phone}</p>
                          </div>
                        ) : (
                          <p style={{ color: '#B0B0B0' }}>Address detail missing</p>
                        )}
                     </div>
                  </div>
                  
                  {order.orderStatus === 'Pending' && (
                    <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                       <button className="btn-primary" onClick={() => handleUpdateStatus(order._id, 'Preparing')} style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                          <CheckCircle2 size={18} /> Accept Order
                       </button>
                    </div>
                  )}
                  {order.orderStatus === 'Preparing' && (
                    <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                       <button className="btn-primary" onClick={() => handleUpdateStatus(order._id, 'Delivered')} style={{ flex: 1, background: '#48c479', color: '#000', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                          <CheckCircle2 size={18} /> Mark as Delivered
                       </button>
                    </div>
                  )}
               </div>
             ))
          )}
        </div>

        <div className="glass" style={{ padding: '25px', borderRadius: '20px', position: 'sticky', top: '100px' }}>
           <h3 style={{ marginBottom: '20px', fontSize: '1.2rem' }}>Live Activity</h3>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', gap: '15px', alignItems: 'start' }}>
                 <div style={{ width: '10px', height: '10px', background: '#48c479', borderRadius: '50%', marginTop: '5px', boxShadow: '0 0 10px #48c479' }}></div>
                 <div>
                    <p style={{ fontSize: '0.9rem', color: '#fff' }}>Dashboard Connected</p>
                    <p style={{ fontSize: '0.75rem', color: '#B0B0B0' }}>Just now</p>
                 </div>
              </div>
              <div style={{ display: 'flex', gap: '15px', alignItems: 'start' }}>
                 <div style={{ width: '10px', height: '10px', background: '#FFC500', borderRadius: '50%', marginTop: '5px' }}></div>
                 <div>
                    <p style={{ fontSize: '0.9rem', color: '#fff' }}>New order channel synced</p>
                    <p style={{ fontSize: '0.75rem', color: '#B0B0B0' }}>2 mins ago</p>
                 </div>
              </div>
              <div style={{ padding: '20px', background: 'rgba(255,255,255,0.03)', borderRadius: '15px', marginTop: '10px' }}>
                 <p style={{ fontSize: '0.85rem', color: '#B0B0B0', marginBottom: '10px' }}>Business Tip:</p>
                 <p style={{ fontSize: '0.9rem', color: '#FFC500' }}>"Accepting orders within 2 minutes increases customer retention by 20%!"</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
