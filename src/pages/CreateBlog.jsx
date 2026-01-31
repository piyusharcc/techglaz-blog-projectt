import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveBlog } from '../utils/localStorage';

const CreateBlog = () => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Tech');
  const [content, setContent] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Naya blog object banana [cite: 82]
    const newBlog = {
      id: Date.now(), // Unique ID 
      title,
      category,
      content,
      date: new Date().toLocaleDateString() // Aaj ki date [cite: 87]
    };

    saveBlog(newBlog); // LocalStorage mein save karna 
    navigate('/blogs'); // Blogs page par vapas jana 
  };

  return (
    <div className="container">
      <h2>Naya Blog Likho</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Title" onChange={(e) => setTitle(e.target.value)} required />
        <select onChange={(e) => setCategory(e.target.value)}>
          <option value="Tech">Tech</option>
          <option value="Lifestyle">Lifestyle</option>
          <option value="Education">Education</option>
        </select>
        <textarea placeholder="Content" onChange={(e) => setContent(e.target.value)} required />
        <button type="submit">Publish Karein</button>
      </form>
    </div>
  );
};

export default CreateBlog;