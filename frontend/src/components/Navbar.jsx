import React, { useState } from 'react';
import { ShoppingCart, Search, User, MapPin, LogOut, LayoutDashboard, Crosshair } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext';
import { useAuth } from '../AuthContext';

const Navbar = ({ searchQuery, setSearchQuery }) => {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [currentLocation, setCurrentLocation] = useState('Sakchi, Jamshedpur');
  const [fetchingLocation, setFetchingLocation] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const locations = ["Sakchi, Jamshedpur", "Bistupur, Jamshedpur", "Adityapur, Jamshedpur", "Golmuri, Jamshedpur", "Telco, Jamshedpur"];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const fetchLiveLocation = () => {
    if ("geolocation" in navigator) {
      setFetchingLocation(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
           try {
             // Reverse geocode using a free API (nominatim API for example)
             const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${position.coords.latitude}&lon=${position.coords.longitude}`);
             const data = await res.json();
             const city = data.address.city || data.address.town || data.address.state || "Unknown Location";
             setCurrentLocation(`${city}, Live Location`);
           } catch(e) {
             setCurrentLocation("Live Location Detected");
           } finally {
             setFetchingLocation(false);
             setShowLocationModal(false);
           }
        },
        (error) => {
           alert("Please enable location services and grant permission.");
           setFetchingLocation(false);
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  return (
    <nav className="navbar glass" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '15px 4%', position: 'sticky', top: 0, zIndex: 1000 }}>
      <Link to="/" className="logo" style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>
        <span style={{ color: '#FFC500' }}>BHOOK</span>
        <span style={{ color: '#FFFFFF' }}>MITAO</span>
      </Link>

      {(!user || user.role === 'customer') && (
        <div className="location-picker" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#B0B0B0', cursor: 'pointer', position: 'relative' }} onClick={() => setShowLocationModal(!showLocationModal)}>
          <MapPin size={18} color="#FFC500" />
          <span>{fetchingLocation ? 'Detecting...' : currentLocation}</span>
          {showLocationModal && (
            <div className="glass" style={{ position: 'absolute', top: '40px', left: '0', width: '280px', zIndex: 1001, padding: '15px', borderRadius: '10px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}>
               <h4 style={{ marginBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '5px' }}>Change Location</h4>
               
               <div style={{ display: 'flex', gap: '8px', marginBottom: '15px' }}>
                  <input 
                    type="text" 
                    placeholder="Enter area or city..." 
                    style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '8px 12px', borderRadius: '8px', fontSize: '0.85rem', outline: 'none' }}
                    onKeyDown={(e) => {
                      if(e.key === 'Enter' && e.target.value.trim()) {
                        setCurrentLocation(e.target.value);
                        setShowLocationModal(false);
                      }
                    }}
                  />
                  <button 
                    onClick={(e) => {
                      const val = e.currentTarget.previousSibling.value;
                      if(val.trim()){
                        setCurrentLocation(val);
                        setShowLocationModal(false);
                      }
                    }}
                    style={{ background: '#FFC500', color: '#000', padding: '0 12px', borderRadius: '8px', fontWeight: 'bold' }}
                  >
                    GO
                  </button>
               </div>

               <button onClick={(e) => { e.stopPropagation(); fetchLiveLocation(); }} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', background: 'rgba(255,197,0,0.1)', color: '#FFC500', borderRadius: '8px', marginBottom: '10px', fontWeight: 'bold', border: '1px solid rgba(255,197,0,0.3)' }}>
                   <Crosshair size={16} /> Use Current Location
               </button>

               <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                 {locations.map(loc => (
                   <div key={loc} style={{ padding: '8px 0', fontSize: '0.85rem', color: currentLocation === loc ? '#FFC500' : '#fff', cursor: 'pointer', transition: 'color 0.2s' }} onClick={(e) => { e.stopPropagation(); setCurrentLocation(loc); setShowLocationModal(false); }} onMouseOver={e => e.target.style.color='#FFC500'} onMouseOut={e => { if (currentLocation !== loc) e.target.style.color='#fff' }}>
                      {loc}
                   </div>
                 ))}
               </div>
            </div>
          )}
        </div>
      )}

      <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        
        <div style={{ display: 'flex', gap: '20px', marginRight: '10px' }}>
          <Link to="/" style={{ color: location.pathname === '/' ? '#FFC500' : '#fff', fontWeight: location.pathname === '/' ? '600' : '400', transition: 'color 0.3s' }}>Home</Link>
          <Link to="/blog" style={{ color: location.pathname === '/blog' ? '#FFC500' : '#fff', fontWeight: location.pathname === '/blog' ? '600' : '400', transition: 'color 0.3s' }}>Blog</Link>
          <Link to="/contact" style={{ color: location.pathname === '/contact' ? '#FFC500' : '#fff', fontWeight: location.pathname === '/contact' ? '600' : '400', transition: 'color 0.3s' }}>Contact</Link>
        </div>

        {(!user || user.role === 'customer') && (
          <>
            <div className="search-bar glass" style={{ display: 'flex', alignItems: 'center', padding: '8px 15px', borderRadius: '30px', gap: '10px' }}>
              <Search size={18} color="#B0B0B0" />
              <input 
                type="text" 
                placeholder="Search restaurants..." 
                style={{ background: 'transparent', border: 'none', color: '#fff', outline: 'none', fontSize: '0.9rem', width: '180px' }} 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <Link to="/cart" className="nav-item" style={{ display: 'flex', alignItems: 'center', gap: '8px', position: 'relative', color: '#fff', transition: 'color 0.3s' }} onMouseOver={e => e.currentTarget.style.color = '#FFC500'} onMouseOut={e => e.currentTarget.style.color = '#fff'}>
              <ShoppingCart size={20} />
              <span>Cart</span>
              {cartCount > 0 && (
                <span style={{ position: 'absolute', top: '-10px', right: '-12px', background: '#FFC500', color: '#000', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '0.7rem', fontWeight: 'bold' }}>
                  {cartCount}
                </span>
              )}
            </Link>
          </>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginLeft: '10px' }}>
          {user ? (
            <>
              {user.role === 'restaurant' && (
                <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#48c479', fontWeight: 'bold' }}>
                  <LayoutDashboard size={18} /> Dashboard
                </Link>
              )}
              <span style={{ color: '#FFC500', fontWeight: '600' }}>Hi, {user.name.split(' ')[0]}</span>
              <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#e03e3e', background: 'transparent' }} title="Logout">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <Link to="/profile" className="nav-item" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', transition: 'color 0.3s' }} onMouseOver={e => e.currentTarget.style.color = '#FFC500'} onMouseOut={e => e.currentTarget.style.color = '#fff'}>
              <User size={20} />
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
