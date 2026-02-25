import React from 'react';
import { useParams } from 'react-router-dom';
import { posts } from '../data';

const PostDetail = () => {
  const { id } = useParams();
  const post = posts.find(p => p.id === Number(id));

  if (!post) return <div style={{ padding: '20px' }}>Пост не найден</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
      <p><strong>Автор:</strong> {post.author}</p>
    </div>
  );
};

export default PostDetail;