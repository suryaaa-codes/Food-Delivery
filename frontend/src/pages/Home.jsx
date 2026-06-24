import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';
import { Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAuth } from '../AuthContext';
import CategoryMenu from '../components/CategoryMenu';

const API_BASE_URL = `${window.location.protocol}//${window.location.hostname}:5050/api`;

const Home = ({ searchQuery }) => {
  const { user } = useAuth();
  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [dishes, setDishes] = useState([]); // New state for matched dishes
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  
  const restaurantSectionRef = React.useRef(null);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/restaurants`);
        setRestaurants(response.data);
        setFilteredRestaurants(response.data);
      } catch (error) {
        console.error('Error fetching restaurants:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurants();
  }, []);

  useEffect(() => {
    let result = restaurants;
    if (searchQuery.trim() !== '') {
      result = result.filter(res => 
        res.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        res.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (activeCategory !== '') {
      result = result.filter(res => res.cuisine === activeCategory);
      axios.get(`${API_BASE_URL}/dishes/category/${activeCategory}`)
        .then(res => {
          let data = res.data;
          if (vegOnly) {
             data = data.filter(d => d.isVeg);
          }
          setDishes(data);
        })
        .catch(() => setDishes([]));
    } else {
      setDishes([]);
    }
    setFilteredRestaurants(result);
    setCurrentPage(1);
  }, [searchQuery, activeCategory, restaurants, vegOnly]);

  const scrollToRestaurants = () => {
    restaurantSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredRestaurants.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredRestaurants.length / itemsPerPage);

  const handlePageChange = (pageNum) => {
    setCurrentPage(pageNum);
    scrollToRestaurants();
  };

  if (loading) return (
    <div className="loading-spinner">
      <div className="spinner" style={{ width: '40px', height: '40px', border: '4px solid #FFC500', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
    </div>
  );

  return (
    <div className="container">
      <section className="hero">
        <div className="hero-content fade-in">
          {user && (
            <div className="welcome-tag" style={{ background: 'rgba(255,197,0,0.1)', color: '#FFC500', display: 'inline-block', padding: '5px 15px', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '15px' }}>
              {user.role === 'restaurant' ? 'RESTRICTED SELLER ACCESS' : `HELLO, ${user.name.toUpperCase()}`}
            </div>
          )}
          <h1 className="hero-title">
            {user?.role === 'restaurant' ? 'Manage Your' : 'Hungry?'} <br /> 
            {user?.role === 'restaurant' ? 'Restaurant Orders' : 'Order Now'} from <span>BHOOK MITAO</span>
          </h1>
          <p className="hero-text">
            {user?.role === 'restaurant' 
              ? 'Real-time dashboard to manage your menu items, track incoming orders, and boost your restaurant revenue.' 
              : 'Experience the best food from top-rated restaurants in your city. Fast delivery, hot food, and unlimited choices.'}
          </p>
          <div className="hero-actions" style={{ display: 'flex', gap: '20px' }}>
            {user?.role === 'restaurant' ? (
               <Link to="/dashboard" className="btn-primary">Go To Dashboard</Link>
            ) : (
               <>
                 <button className="btn-primary" onClick={scrollToRestaurants}>Explore Restaurants</button>
                 <button className="glass" style={{ padding: '12px 24px', borderRadius: '8px', color: '#fff', fontWeight: '600' }}>Today's Deals</button>
               </>
            )}
          </div>
        </div>
        <div className="hero-image fade-in">
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800" alt="Delicious Food" />
        </div>
      </section>

      {!user || user.role === 'customer' ? (
        <section className="whats-on-mind">
          <h2 style={{ fontSize: '1.6rem', marginBottom: '10px' }}>What's on your mind?</h2>
          <CategoryMenu activeCategory={activeCategory} setCategory={setActiveCategory} />
          
          {activeCategory && dishes.length > 0 && (
            <div className="category-dishes fade-in" style={{ marginTop: '20px', paddingBottom: '40px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                 <h2 style={{ fontSize: '1.6rem' }}>Top {activeCategory} dishes for you</h2>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '0.9rem', color: '#B0B0B0' }}>Veg Only</span>
                    <div onClick={() => setVegOnly(!vegOnly)} style={{ width: '40px', height: '20px', background: vegOnly ? '#48c479' : '#333', borderRadius: '20px', position: 'relative', cursor: 'pointer' }}>
                       <div style={{ width: '16px', height: '16px', background: '#fff', borderRadius: '50%', position: 'absolute', top: '2px', left: vegOnly ? '22px' : '2px', transition: '0.3s' }}></div>
                    </div>
                 </div>
               </div>
               <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
                  {dishes.slice(0, 8).map(dish => (
                    <div key={dish._id} className="glass" style={{ borderRadius: '15px', overflow: 'hidden', padding: '15px', border: '1px solid rgba(255,255,255,0.05)' }}>
                       <img 
                         src={dish.image} 
                         alt={dish.name} 
                         style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '10px' }} 
                         onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400'; }}
                       />
                       <div style={{ marginTop: '12px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                             <h4 style={{ margin: 0, fontSize: '0.95rem', color: '#fff' }}>{dish.name}</h4>
                             <div style={{ width: '12px', height: '12px', border: `2px solid ${dish.isVeg ? '#48c479' : '#e03e3e'}`, padding: '2px', borderRadius: '2px' }}>
                                <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: dish.isVeg ? '#48c479' : '#e03e3e' }}></div>
                             </div>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                             <span style={{ color: '#FFC500', fontWeight: 'bold' }}>₹{dish.price}</span>
                             <Link to={`/restaurant/${dish.restaurantId}`} style={{ fontSize: '0.8rem', color: '#FFC500', textDecoration: 'none', fontWeight: 'bold' }}>View Store</Link>
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}
        </section>
      ) : null}

      <section className="restaurants-section" ref={restaurantSectionRef}>
        <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '20px' }}>
          <h2 style={{ fontSize: '2rem' }}>{searchQuery ? `Results for "${searchQuery}"` : "Popular Restaurants"}</h2>
          <div className="filters glass" style={{ display: 'flex', padding: '10px 20px', borderRadius: '30px', gap: '20px', fontSize: '0.9rem', color: '#B0B0B0', overflowX: 'auto' }}>
            <div className="filter-item" style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: '#FFC500' }}>
              <Filter size={16} /> Filters
            </div>
            <div className="filter-item" style={{ cursor: 'pointer' }} onClick={() => { setFilteredRestaurants(restaurants.filter(r => r.rating >= 4.5)); setCurrentPage(1); }}>Rating 4.5+</div>
            <div className="filter-item" style={{ cursor: 'pointer' }} onClick={() => { setFilteredRestaurants(restaurants.filter(r => r.offers)); setCurrentPage(1); }}>Offers</div>
            <div className="filter-item" style={{ cursor: 'pointer' }} onClick={() => { setFilteredRestaurants([...restaurants].sort((a,b) => a.distance - b.distance)); setCurrentPage(1); }}>Nearest</div>
            <div className="filter-item" style={{ cursor: 'pointer' }} onClick={() => { setFilteredRestaurants(restaurants); setCurrentPage(1); }}>Reset</div>
          </div>
        </div>

        <div className="restaurant-grid">
          {currentItems.length > 0 ? (
            currentItems.map(res => (
              <RestaurantCard key={res.id} restaurant={res} />
            ))
          ) : (
             <div style={{ textAlign: 'center', width: '100%', padding: '50px 0', color: '#B0B0B0', gridColumn: '1 / -1' }}>
               <h3>No restaurants found matching your criteria.</h3>
            </div>
          )}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', marginTop: '50px' }}>
             <button 
                onClick={() => handlePageChange(currentPage - 1)} 
                disabled={currentPage === 1}
                className="glass"
                style={{ padding: '10px', borderRadius: '50%', color: currentPage === 1 ? '#555' : '#FFC500', cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
             >
                <ChevronLeft size={24} />
             </button>
             
             <div style={{ display: 'flex', gap: '10px' }}>
                {[...Array(totalPages)].map((_, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => handlePageChange(idx + 1)}
                    className="glass"
                    style={{ 
                       width: '40px', height: '40px', borderRadius: '8px',
                       background: currentPage === idx + 1 ? '#FFC500' : 'rgba(255,255,255,0.05)',
                       color: currentPage === idx + 1 ? '#000' : '#fff',
                       fontWeight: 'bold', border: currentPage === idx + 1 ? 'none' : '1px solid rgba(255,255,255,0.1)'
                    }}
                  >
                     {idx + 1}
                  </button>
                ))}
             </div>

             <button 
                onClick={() => handlePageChange(currentPage + 1)} 
                disabled={currentPage === totalPages}
                className="glass"
                style={{ padding: '10px', borderRadius: '50%', color: currentPage === totalPages ? '#555' : '#FFC500', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
             >
                <ChevronRight size={24} />
             </button>
          </div>
        )}

      </section>
    </div>
  );
};

export default Home;
