import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#333', color: '#fff' }}>
      <div className="logo">
        <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>TECHGLAZ LAB</Link>
      </div>
      <ul style={{ display: 'flex', listStyle: 'none', gap: '20px' }}>
        <li><Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Home</Link></li>
        <li><Link to="/blogs" style={{ color: '#fff', textDecoration: 'none' }}>All Blogs</Link></li>
        <li><Link to="/create" style={{ color: '#fff', textDecoration: 'none' }}>Create Blog</Link></li>
        <li><Link to="/about" style={{ color: '#fff', textDecoration: 'none' }}>About</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;