import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => {
  return (
    <div className="blog-card" style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', width: '300px' }}>
      {/* Blog Title [cite: 32] */}
      <h3>{blog.title}</h3>
      
      {/* Category [cite: 49] */}
      <p><small>Category: {blog.category}</small></p>
      
      {/* Short description / Content excerpt [cite: 34] */}
      <p>{blog.content.substring(0, 100)}...</p>
      
      {/* Date [cite: 36] */}
      <p><small>Published on: {blog.date}</small></p>
      
      {/* Read More button jo details page par le jayega [cite: 37, 96] */}
      <Link to={`/blogs/${blog.id}`}>
        <button>Read More</button>
      </Link>
    </div>
  );
};

export default BlogCard;