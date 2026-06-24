import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [formStatus, setFormStatus] = useState('idle'); // idle, sending, sent

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => {
      setFormStatus('sent');
      e.target.reset();
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };

  const inputStyle = { width: '100%', padding: '15px', marginBottom: '20px', borderRadius: '8px', border: '1px solid rgba(255,197,0,0.2)', background: 'rgba(0,0,0,0.5)', color: '#fff', outline: 'none', fontSize: '1rem', transition: 'border 0.3s' };

  return (
    <div className="container" style={{ paddingTop: '120px', minHeight: '80vh' }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass"
        style={{ maxWidth: '1000px', margin: '0 auto', borderRadius: '20px', overflow: 'hidden', display: 'flex', flexWrap: 'wrap' }}
      >
        <div style={{ flex: '1 1 400px', background: 'linear-gradient(135deg, rgba(255, 197, 0, 0.1) 0%, rgba(0,0,0,0) 100%)', padding: '50px' }}>
          <h2 style={{ fontSize: '2.2rem', marginBottom: '20px', color: 'var(--primary)' }}>Get in Touch</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '40px', fontSize: '1.05rem' }}>Have a question, feedback, or a special request? We'd love to hear from you. Our team is always ready to assist you!</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
               <div style={{ background: 'rgba(255,197,0,0.1)', padding: '12px', borderRadius: '50%', color: 'var(--primary)' }}><MapPin /></div>
               <div>
                 <h4 style={{ margin: 0, fontSize: '1.1rem' }}>Our Headquarters</h4>
                 <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>Main Road, Sakchi, Jamshedpur</p>
               </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
               <div style={{ background: 'rgba(255,197,0,0.1)', padding: '12px', borderRadius: '50%', color: 'var(--primary)' }}><Phone /></div>
               <div>
                 <h4 style={{ margin: 0, fontSize: '1.1rem' }}>Phone Number</h4>
                 <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>+91 98765 43210</p>
               </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
               <div style={{ background: 'rgba(255,197,0,0.1)', padding: '12px', borderRadius: '50%', color: 'var(--primary)' }}><Mail /></div>
               <div>
                 <h4 style={{ margin: 0, fontSize: '1.1rem' }}>Email Address</h4>
                 <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>support@bhookmitao.com</p>
               </div>
            </div>
          </div>
        </div>

        <div style={{ flex: '1 1 500px', padding: '50px' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'flex', gap: '20px' }}>
              <input type="text" placeholder="First Name" style={inputStyle} required />
              <input type="text" placeholder="Last Name" style={inputStyle} required />
            </div>
            <input type="email" placeholder="Your Email" style={inputStyle} required />
            <input type="text" placeholder="Subject" style={inputStyle} required />
            <textarea placeholder="Message" rows="5" style={{ ...inputStyle, resize: 'vertical' }} required></textarea>
            
            <button type="submit" className="btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', opacity: formStatus === 'sending' ? 0.7 : 1 }}>
              {formStatus === 'idle' && <><Send size={18} /> Send Message</>}
              {formStatus === 'sending' && "Sending..."}
              {formStatus === 'sent' && "Message Sent!"}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;
