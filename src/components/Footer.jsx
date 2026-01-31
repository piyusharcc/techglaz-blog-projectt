import React from 'react';

const Footer = () => {
  return (
    <footer style={{ 
      textAlign: 'center', 
      padding: '20px', 
      background: '#333', 
      color: '#fff', 
      marginTop: '40px' 
    }}>
      <p>&copy; 2024 Techglaz Lab. All Rights Reserved.</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '10px' }}>
        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>LinkedIn</a>
        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>GitHub</a>
        <a href="#" style={{ color: '#fff', textDecoration: 'none' }}>Twitter</a>
      </div>
    </footer>
  );
};

export default Footer;