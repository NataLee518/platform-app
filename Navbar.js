import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc', display: 'flex', backgroundColor:'#FF9B51', gap: '20px' }}>
      <h2 style={{ color:'#25343F', margin: 0 }}>JS-Медиа</h2>
      <Link to="/" style={{color:'#25343F'}}>Главная</Link>
    </nav>
  );
};

export default Navbar;