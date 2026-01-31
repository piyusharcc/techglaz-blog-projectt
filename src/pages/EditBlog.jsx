import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBlogs } from '../utils/localStorage';

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // States for form fields [cite: 67]
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    const blogs = getBlogs();
    const blogToEdit = blogs.find((b) => b.id === parseInt(id));
    if (blogToEdit) {
      setTitle(blogToEdit.title);
      setCategory(blogToEdit.category);
      setContent(blogToEdit.content);
    }
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    const blogs = getBlogs();
    
    // Blog update karne ka logic [cite: 80]
    const updatedBlogs = blogs.map((b) => 
      b.id === parseInt(id) ? { ...b, title, category, content } : b
    );

    localStorage.setItem('blogs', JSON.stringify(updatedBlogs));
    navigate(`/blogs/${id}`); // Update ke baad wapas details page par
  };

  return (
    <div className="edit-blog">
      <h2>Edit Your Blog</h2>
      <form onSubmit={handleUpdate}>
        <input 
          type="text" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          required 
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Tech">Tech</option>
          <option value="Lifestyle">Lifestyle</option>
          <option value="Education">Education</option>
        </select>
        <textarea 
          value={content} 
          onChange={(e) => setContent(e.target.value)} 
          required 
        />
        <button type="submit">Update Blog</button>
        <button type="button" onClick={() => navigate(-1)}>Cancel</button>
      </form>
    </div>
  );
};

export default EditBlog;