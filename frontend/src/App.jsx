import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { CartProvider } from './CartContext';
import { AuthProvider } from './AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RestaurantDetail from './pages/RestaurantDetail';
import Cart from './pages/Cart';
import SignIn from './pages/SignIn';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Policy from './pages/Policy';
import Dashboard from './pages/Dashboard';
import { useAuth } from './AuthContext';
import { Navigate } from 'react-router-dom';
import './App.css';
import './index.css';

const ProtectedRoute = ({ children, role }) => {
  const { user, token } = useAuth();
  if (!token) return <Navigate to="/profile" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return children;
};

const AppRoutes = ({ searchQuery }) => {
  const { user } = useAuth();
  if (user?.role === 'restaurant') return <Navigate to="/dashboard" />;
  return <Home searchQuery={searchQuery} />;
};

const App = () => {
  const [searchQuery, setSearchQuery] = React.useState('');

  return (
    <div className="App">
      <AuthProvider>
        <CartProvider>
          <Router>
            <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <Routes>
              <Route path="/" element={<AppRoutes searchQuery={searchQuery} />} />
              <Route path="/restaurant/:id" element={<ProtectedRoute><RestaurantDetail /></ProtectedRoute>} />
              <Route path="/cart" element={<ProtectedRoute role="customer"><Cart /></ProtectedRoute>} />
              <Route path="/profile" element={<SignIn />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/policy" element={<Policy />} />
              <Route path="/dashboard" element={<ProtectedRoute role="restaurant"><Dashboard /></ProtectedRoute>} />
            </Routes>
            <footer style={{ background: '#0A0A0A', padding: '60px 0', marginTop: '50px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
               <div className="container" style={{ textAlign: 'center' }}>
                  <h3 style={{ color: '#FFC500', fontSize: '2rem', marginBottom: '10px', fontFamily: 'var(--font-heading)' }}>BHOOK MITAO</h3>
                  <p style={{ color: '#B0B0B0', fontSize: '0.9rem' }}>© 2026 BHOOK MITAO Food Delivery service.</p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', marginTop: '20px', color: '#B0B0B0' }}>
                     <Link to="/" style={{ cursor: 'pointer', transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color='#FFC500'} onMouseOut={e => e.target.style.color='#B0B0B0'}>About</Link>
                     <Link to="/contact" style={{ cursor: 'pointer', transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color='#FFC500'} onMouseOut={e => e.target.style.color='#B0B0B0'}>Feedback</Link>
                     <Link to="/policy" style={{ cursor: 'pointer', transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color='#FFC500'} onMouseOut={e => e.target.style.color='#B0B0B0'}>Terms</Link>
                     <Link to="/policy" style={{ cursor: 'pointer', transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color='#FFC500'} onMouseOut={e => e.target.style.color='#B0B0B0'}>Privacy</Link>
                  </div>
               </div>
            </footer>
          </Router>
        </CartProvider>
      </AuthProvider>
    </div>
  );
};

export default App;
