import React, { useState } from 'react';
import { Mail, Lock, User, LogIn, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import axios from 'axios';

const API_BASE_URL = `${window.location.protocol}//${window.location.hostname}:5050/api`;

const SignIn = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorStr, setErrorStr] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'customer' });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorStr('');
    
    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register';
      const payload = isLogin ? { email: formData.email, password: formData.password } : formData;
      
      const res = await axios.post(`${API_BASE_URL}${endpoint}`, payload);
      
      login(res.data.user, res.data.token);
      setSuccess(true);
      setTimeout(() => {
        if (res.data.user.role === 'restaurant') navigate('/dashboard');
        else navigate('/');
      }, 1500);
      
    } catch (err) {
       setErrorStr(err.response?.data?.error || 'Something went wrong. Please try again.');
    } finally {
       setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="container" style={{ padding: '100px 0', textAlign: 'center', minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="glass fade-in" style={{ padding: '50px', borderRadius: '20px', maxWidth: '400px', width: '100%' }}>
          <CheckCircle2 size={64} color="#48c479" style={{ margin: '0 auto 20px' }} />
          <h2 style={{ marginBottom: '10px' }}>{isLogin ? 'Welcome Back!' : 'Account Created!'}</h2>
          <p style={{ color: '#B0B0B0' }}>Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container fade-in" style={{ padding: '60px 4%', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="glass" style={{ maxWidth: '450px', width: '100%', padding: '40px', borderRadius: '20px', position: 'relative', overflow: 'hidden' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>
            <span style={{ color: '#FFC500' }}>BHOOK</span> MITAO
          </h1>
          <p style={{ color: '#B0B0B0' }}>{isLogin ? 'Login to your account to order faster.' : 'Create an account to track your tasty orders.'}</p>
          {errorStr && <p style={{ color: '#e03e3e', marginTop: '10px', background: 'rgba(224, 62, 62, 0.1)', padding: '10px', borderRadius: '8px' }}>{errorStr}</p>}
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {!isLogin && (
            <>
              <div className="input-group" style={{ position: 'relative' }}>
                <User size={20} color="#B0B0B0" style={{ position: 'absolute', top: '15px', left: '15px' }} />
                <input 
                  type="text" name="name" 
                  placeholder="Full Name" 
                  required={!isLogin}
                  value={formData.name} onChange={handleChange}
                  style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', padding: '15px 15px 15px 45px', borderRadius: '10px', color: '#fff', outline: 'none', fontSize: '1rem' }} 
                />
              </div>
              <div style={{ display: 'flex', gap: '15px', marginTop: '-5px', marginBottom: '5px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: formData.role === 'customer' ? '#FFC500' : '#B0B0B0' }}>
                  <input type="radio" name="role" value="customer" checked={formData.role === 'customer'} onChange={handleChange} style={{ accentColor: '#FFC500' }} />
                  Customer
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: formData.role === 'restaurant' ? '#FFC500' : '#B0B0B0' }}>
                  <input type="radio" name="role" value="restaurant" checked={formData.role === 'restaurant'} onChange={handleChange} style={{ accentColor: '#FFC500' }} />
                  Restaurant Seller
                </label>
              </div>
            </>
          )}

          <div className="input-group" style={{ position: 'relative' }}>
            <Mail size={20} color="#B0B0B0" style={{ position: 'absolute', top: '15px', left: '15px' }} />
            <input 
              type="email" name="email"
              placeholder="Email Address" 
              required value={formData.email} onChange={handleChange}
              style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', padding: '15px 15px 15px 45px', borderRadius: '10px', color: '#fff', outline: 'none', fontSize: '1rem' }} 
            />
          </div>

          <div className="input-group" style={{ position: 'relative' }}>
            <Lock size={20} color="#B0B0B0" style={{ position: 'absolute', top: '15px', left: '15px' }} />
            <input 
              type="password" name="password"
              placeholder="Password" 
              required value={formData.password} onChange={handleChange}
              style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', padding: '15px 15px 15px 45px', borderRadius: '10px', color: '#fff', outline: 'none', fontSize: '1rem' }} 
            />
          </div>

          {isLogin && (
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" style={{ color: '#FFC500', fontSize: '0.9rem', fontWeight: 'bold', background: 'none' }}>Forgot Password?</button>
            </div>
          )}

          <button type="submit" className="btn-primary" disabled={loading} style={{ padding: '15px', fontSize: '1.1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginTop: '10px', opacity: loading ? 0.7 : 1 }}>
            {loading ? "Processing..." : (
              <>
                {isLogin ? 'Sign In' : 'Create Account'}
                <LogIn size={20} />
              </>
            )}
          </button>
        </form>

        <div style={{ marginTop: '30px', textAlign: 'center', color: '#B0B0B0', fontSize: '0.95rem' }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button type="button" onClick={() => { setIsLogin(!isLogin); setErrorStr(''); }} style={{ color: '#FFC500', fontWeight: 'bold', background: 'none', fontSize: '0.95rem' }}>
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </div>
        
      </div>
    </div>
  );
};

export default SignIn;
