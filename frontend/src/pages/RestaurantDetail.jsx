import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../CartContext';
import { useAuth } from '../AuthContext';
import { Star, Clock, ArrowLeft, MapPin } from 'lucide-react';

const API_BASE_URL = `${window.location.protocol}//${window.location.hostname}:5050/api`;

const RestaurantDetail = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, cartItems } = useCart();
  const { token, user } = useAuth();

  const [vegOnly, setVegOnly] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resRest = await axios.get(`${API_BASE_URL}/restaurants/${id}`);
        setRestaurant(resRest.data);
        const resMenu = await axios.get(`${API_BASE_URL}/menu/${id}`);
        setMenu(resMenu.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const filteredMenu = vegOnly ? menu.filter(item => item.isVeg) : menu;

  if (loading) return <div className="container" style={{paddingTop: '120px', textAlign: 'center'}}><h2>Loading your food...</h2></div>;
  if (!restaurant) return <div className="container" style={{paddingTop: '120px', textAlign: 'center'}}><h2>Restaurant not found</h2></div>;

  return (
    <div className="restaurant-detail" style={{ paddingTop: '80px', minHeight: '100vh' }}>
      {/* Restaurant Header */}
      <div className="hero-section" style={{ position: 'relative', height: '350px', overflow: 'hidden' }}>
        <img 
           src={restaurant.image} 
           alt={restaurant.name} 
           style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.5) blur(2.5px)' }} 
        />
        <div className="container" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'flex-end', paddingBottom: '40px' }}>
           <div className="fade-in">
              <Link to="/" style={{ display: 'flex', alignItems: 'center', color: '#fff', textDecoration: 'none', marginBottom: '20px', gap: '8px', fontWeight: 'bold' }}>
                 <ArrowLeft size={20} /> Back to Browse
              </Link>
              <h1 style={{ fontSize: '3.5rem', fontWeight: '900', color: '#fff', marginBottom: '10px' }}>{restaurant.name}</h1>
              <div style={{ display: 'flex', gap: '25px', color: '#fff', fontSize: '1.1rem' }}>
                 <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Star size={18} fill="#FFC500" color="#FFC500" /> {restaurant.rating}</p>
                 <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Clock size={18} /> {restaurant.delivery_time}</p>
                 <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><MapPin size={18} /> {restaurant.distance} km away</p>
              </div>
           </div>
        </div>
      </div>

      <div className="container" style={{ marginTop: '-40px', position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '30px' }}>
           <h2 style={{ fontSize: '2rem', fontWeight: '800' }}>Menu Items</h2>
           <div style={{ display: 'flex', alignItems: 'center', gap: '15px', background: 'rgba(0,0,0,0.6)', padding: '10px 20px', borderRadius: '30px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)' }}>
              <span style={{ fontSize: '1rem', color: '#fff', fontWeight: '700' }}>Veg Only</span>
              <div 
                 onClick={() => setVegOnly(!vegOnly)}
                 style={{ 
                   width: '45px', 
                   height: '24px', 
                   background: vegOnly ? '#48c479' : '#333', 
                   borderRadius: '20px', 
                   position: 'relative', 
                   cursor: 'pointer',
                   transition: '0.3s'
                 }}
              >
                 <div style={{ 
                   width: '18px', 
                   height: '18px', 
                   background: '#fff', 
                   borderRadius: '50%', 
                   position: 'absolute', 
                   top: '3px', 
                   left: vegOnly ? '24px' : '3px',
                   transition: '0.3s'
                 }}></div>
              </div>
           </div>
        </div>

        <div className="menu-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px', paddingBottom: '100px' }}>
           {filteredMenu.map(item => {
             const inCart = cartItems.find(i => i.id === item.id);
             return (
               <div key={item._id} className="menu-card glass fade-in" style={{ borderRadius: '20px', overflow: 'hidden', transition: '0.3s' }}>
                  <img src={item.image} alt={item.name} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
                  <div style={{ padding: '25px' }}>
                     <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
                        <h3 style={{ fontSize: '1.4rem', fontWeight: '700' }}>{item.name}</h3>
                        <div style={{ 
                            width: '18px', 
                            height: '18px', 
                            border: `2px solid ${item.isVeg ? '#48c479' : '#e03e3e'}`, 
                            padding: '2px', 
                            borderRadius: '3px',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}>
                           <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.isVeg ? '#48c479' : '#e03e3e' }}></div>
                        </div>
                     </div>
                     <p style={{ color: '#B0B0B0', fontSize: '0.95rem', marginBottom: '20px', lineHeight: '1.5', height: '45px', overflow: 'hidden' }}>{item.description}</p>
                     <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '1.5rem', fontWeight: '800', color: '#FFC500' }}>₹{item.price}</span>
                        <button 
                          className="btn-primary" 
                          onClick={() => addToCart(item)}
                          style={{ padding: '10px 25px', borderRadius: '30px' }}
                        >
                           {inCart ? `Added (${inCart.qty})` : 'Add to Cart'}
                        </button>
                     </div>
                  </div>
               </div>
             );
           })}
        </div>
      </div>

      {cartItems.length > 0 && (
        <Link to="/cart" className="cart-floating glass fade-in" style={{ 
            background: '#FFC500', color: '#000', 
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
            width: '90%', maxWidth: '400px', padding: '15px 25px', borderRadius: '30px',
            position: 'fixed', bottom: '30px', left: '50%', transform: 'translateX(-50%)',
            fontWeight: 'bold', fontSize: '1.1rem', boxShadow: '0 10px 40px rgba(255, 197, 0, 0.4)', zIndex: 100
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
             <span style={{ background: '#000', color: '#FFC500', width: '30px', height: '30px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '0.9rem' }}>{cartItems.length}</span>
             <span>View Cart</span>
          </div>
          <span>₹{cartItems.reduce((acc, i) => acc + (i.price * i.qty), 0)} →</span>
        </Link>
      )}
    </div>
  );
};

export default RestaurantDetail;
