import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import notebook from './components/notebook.jpg';
import Home from './pages/Home';
import PostDetail from './pages/PostDetail';

function App() {
  return (
    
    <Router>
      <Navbar />
      <div className='container'>
      <img src={notebook} alt="notebook" width={'70%'} style={{margin: '20px'}} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post/:id" element={<PostDetail />} />
      </Routes>
      </div>
    </Router>
    
  );
}

export default App;