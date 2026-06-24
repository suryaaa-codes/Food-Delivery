import React from 'react';
import { Star, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const RestaurantCard = ({ restaurant }) => {
  return (
    <Link to={`/restaurant/${restaurant.id}`} className="restaurant-card fade-in">
      {restaurant.offers && (
        <div className="offer-badge">{restaurant.offers}</div>
      )}
      <img 
        src={restaurant.image} 
        alt={restaurant.name} 
        className="card-img" 
        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800'; }}
      />
      <div className="card-info">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <h3 className="card-title">{restaurant.name}</h3>
          {restaurant.distance && (
             <div style={{ display: 'flex', alignItems: 'center', gap: '3px', color: '#B0B0B0', fontSize: '0.8rem', background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px' }}>
                <MapPin size={12} color="#FFC500" /> {restaurant.distance} km
             </div>
          )}
        </div>
        <p className="card-cuisine">{restaurant.cuisine}</p>
        <div className="card-meta">
          <div className="rating" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Star size={14} fill="currentColor" />
            {restaurant.rating}
          </div>
          <div className="delivery-time" style={{ color: '#B0B0B0', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={14} />
            {restaurant.delivery_time}
          </div>
          <div className="price" style={{ color: '#B0B0B0' }}>{restaurant.price_for_two}</div>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;
