import React, { useState, useEffect } from 'react';
import { getBlogs } from '../utils/localStorage';
import BlogCard from '../components/BlogCard';

const Blogs = () => {
  const [allBlogs, setAllBlogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    setAllBlogs(getBlogs());
  }, []);

  // Filter karne ka logic [cite: 38, 42]
  const filteredBlogs = allBlogs.filter((blog) => {
    const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'All' || blog.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ padding: '20px' }}>
      <h1>All Blogs</h1>

      {/* Search aur Filter UI */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          placeholder="Search by title..." 
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '8px' }}
        />
        <select onChange={(e) => setCategory(e.target.value)} style={{ padding: '8px' }}>
          <option value="All">All Categories</option>
          <option value="Tech">Tech</option>
          <option value="Lifestyle">Lifestyle</option>
          <option value="Education">Education</option>
        </select>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {filteredBlogs.length > 0 ? (
          filteredBlogs.map((blog) => <BlogCard key={blog.id} blog={blog} />)
        ) : (
          <p>Koi blog nahi mila.</p>
        )}
      </div>
    </div>
  );
};

export default Blogs;cccccccccccccccccccccccccccccccccccccccccccccccccccccccc