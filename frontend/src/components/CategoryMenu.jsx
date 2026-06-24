import React from 'react';

const categories = [
  { name: 'Biryani', image: 'https://images.unsplash.com/photo-1563379091339-03b17af4a4f8?auto=format&fit=crop&q=80&w=150' },
  { name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=150' },
  { name: 'Burger', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=150' },
  { name: 'Thali', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=150' },
  { name: 'Chinese', image: 'https://images.unsplash.com/photo-1526318822725-58c42359570a?auto=format&fit=crop&q=80&w=150' },
  { name: 'Sweets', image: 'https://images.unsplash.com/photo-1589113103503-4940523e10bd?auto=format&fit=crop&q=80&w=150' },
  { name: 'Cakes', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=150' },
  { name: 'Beverages', image: 'https://images.unsplash.com/photo-1544145945-f904253db0ad?auto=format&fit=crop&q=80&w=150' }
];

const CategoryMenu = ({ activeCategory, setCategory }) => {
  return (
    <div className="category-menu" style={{ 
      margin: '40px 0', 
      paddingBottom: '20px', 
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      overflowX: 'auto',
      display: 'flex',
      gap: '25px',
      scrollbarWidth: 'none',
      msOverflowStyle: 'none'
    }}>
      <style>{`.category-menu::-webkit-scrollbar { display: none; }`}</style>
      {categories.map((cat) => (
        <div 
          key={cat.name} 
          onClick={() => setCategory(cat.name === activeCategory ? '' : cat.name)}
          style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            gap: '12px', 
            cursor: 'pointer',
            minWidth: '94px',
            transition: 'transform 0.3s ease'
          }}
          className="category-item"
        >
          <div style={{ 
            width: '94px', 
            height: '94px', 
            borderRadius: '50%', 
            overflow: 'hidden', 
            border: activeCategory === cat.name ? '3px solid #FFC500' : '3px solid transparent',
            transition: 'all 0.3s ease',
            transform: activeCategory === cat.name ? 'scale(1.1)' : 'scale(1)',
            boxShadow: activeCategory === cat.name ? '0 0 15px rgba(255, 197, 0, 0.4)' : 'none'
          }}>
            <img 
              src={cat.image} 
              alt={cat.name} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=300'; }}
            />
          </div>
          <span style={{ 
            fontSize: '0.9rem', 
            fontWeight: activeCategory === cat.name ? 'bold' : '500', 
            color: activeCategory === cat.name ? '#FFC500' : '#fff' 
          }}>
            {cat.name}
          </span>
        </div>
      ))}
    </div>
  );
};

export default CategoryMenu;
