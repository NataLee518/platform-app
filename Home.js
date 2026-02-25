import React from 'react';
import { Link } from 'react-router-dom';
import { posts } from '../data';

const Home = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Последние публикации</h1>
      <div style={{ display: 'grid', gap: '20px' }}>
        {posts.map(post => (
          <div key={post.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <Link to={`/post/${post.id}`}>Читать далее →</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;