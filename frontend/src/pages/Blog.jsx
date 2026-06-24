import React from 'react';
import { motion } from 'framer-motion';

const blogPosts = [
  {
    id: 1,
    title: "10 Must-Try Local Delicacies",
    date: "April 15, 2026",
    excerpt: "Discover the hidden gems and mouth-watering street food that you simply can't miss in your city. From spicy chaat to sweet jalebis, we've got it all covered.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "The Rise of Vegan Cloud Kitchens",
    date: "April 10, 2026",
    excerpt: "Veganism is taking over the delivery scene. Read about the top sustainable and plant-based cloud kitchens that are changing the way we eat.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "Mastering the Art of Perfect Pizza",
    date: "April 5, 2026",
    excerpt: "Ever wondered what makes a Neapolitan pizza so irresistible? We take a deep dive into dough hydration, wood-fired ovens, and the finest mozzarella.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800"
  }
];

const Blog = () => {
  return (
    <div className="container" style={{ paddingTop: '120px', minHeight: '80vh' }}>
      <motion.h1 
        className="section-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Welcome to the <span style={{ color: '#fff' }}>Bhook Blog</span>
      </motion.h1>
      <motion.p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '50px', fontSize: '1.1rem' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Read the latest stories, recipes, and food trends from our culinary experts.
      </motion.p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
        {blogPosts.map((post, index) => (
          <motion.div 
            key={post.id}
            className="glass"
            style={{ borderRadius: '15px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 + 0.3 }}
            whileHover={{ y: -5, boxShadow: '0 15px 30px rgba(0,0,0,0.6)' }}
          >
            <div style={{ height: '200px', width: '100%', overflow: 'hidden' }}>
               <img src={post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} className="blog-img" />
            </div>
            <div style={{ padding: '25px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
              <span style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '10px' }}>{post.date}</span>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '15px', lineHeight: '1.3' }}>{post.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '20px', flexGrow: 1 }}>{post.excerpt}</p>
              <button className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--primary)', color: 'var(--primary)', padding: '10px 0', width: '100%' }}>Read More</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
