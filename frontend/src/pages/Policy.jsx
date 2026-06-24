import React from 'react';
import { motion } from 'framer-motion';

const Policy = () => {
  return (
    <div className="container" style={{ paddingTop: '120px', minHeight: '80vh', maxWidth: '900px' }}>
      <motion.div 
        className="glass"
        style={{ padding: '50px', borderRadius: '20px' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 style={{ color: 'var(--primary)', marginBottom: '10px', fontSize: '2.5rem' }}>Policies & Terms</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '40px', fontStyle: 'italic' }}>Last updated: April 17, 2026</p>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '15px' }}>1. Privacy Policy</h2>
          <p style={{ color: '#ccc', marginBottom: '15px', lineHeight: '1.8' }}>
            At BHOOK MITAO, we take your privacy seriously. We collect personal data such as your name, delivery address, phone number, and order history strictly for the purpose of fulfilling your orders and improving our services. 
          </p>
          <p style={{ color: '#ccc', marginBottom: '15px', lineHeight: '1.8' }}>
            We do not sell your personal data to third parties. We use industry-standard encryption to protect your sensitive information such as passwords and payment details.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '15px' }}>2. Terms of Service</h2>
          <p style={{ color: '#ccc', marginBottom: '15px', lineHeight: '1.8' }}>
            By using BHOOK MITAO, you agree to comply with our terms. We strive to provide accurate information regarding restaurant menus, pricing, and availability. However, these are subject to change without prior notice.
          </p>
          <ul style={{ color: '#ccc', paddingLeft: '20px', lineHeight: '1.8', marginBottom: '15px' }}>
            <li>Users must be 18 years or older to order age-restricted items.</li>
            <li>We reserve the right to ban users who abuse the platform, request fraudulent refunds, or harass delivery partners.</li>
            <li>Coupons and promotional offers are subject to specific terms and cannot be combined unless explicitly stated.</li>
          </ul>
        </section>

        <section style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '15px' }}>3. Refund & Cancellation</h2>
          <p style={{ color: '#ccc', marginBottom: '15px', lineHeight: '1.8' }}>
            Orders cannot be cancelled once the restaurant has started preparing the food. If you receive an incorrect, damaged, or incomplete order, please reach out to our support within 24 hours of delivery with photographic evidence for a full or partial refund.
          </p>
        </section>

        <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.1)', margin: '40px 0' }} />
        
        <p style={{ color: 'var(--primary)', textAlign: 'center', fontSize: '1.1rem' }}>
          If you have any questions about these policies, please visit our <a href="/contact" style={{ textDecoration: 'underline', color: '#fff' }}>Contact page</a>.
        </p>

      </motion.div>
    </div>
  );
};

export default Policy;
