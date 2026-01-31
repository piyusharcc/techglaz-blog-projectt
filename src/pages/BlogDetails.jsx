import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBlogs, deleteBlog } from '../utils/localStorage';

const BlogDetails = () => {
  const { id } = useParams(); // URL se ID nikalne ke liye
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    const blogs = getBlogs();
    const foundBlog = blogs.find((b) => b.id === parseInt(id));
    setBlog(foundBlog);
  }, [id]);

  if (!blog) return <p>Blog loading...</p>;

  const handleDelete = () => {
    if (window.confirm("Kya aap sach mein ye blog delete karna chahte hain?")) { [cite: 69]
      deleteBlog(blog.id); [cite: 68]
      navigate('/blogs');
    }
  };

  return (
    <div className="blog-details">
      <button onClick={() => navigate('/blogs')}>Back to Blogs</button> [cite: 50]
      <h1>{blog.title}</h1> [cite: 45]
      <p><strong>Category:</strong> {blog.category}</p> [cite: 49]
      <p><small>Published on: {blog.date}</small></p> [cite: 48]
      <div className="content">
        <p>{blog.content}</p> [cite: 45]
      </div>
      
      <div style={{ marginTop: '20px' }}>
        <button onClick={() => navigate(`/edit/${blog.id}`)}>Edit Blog</button> [cite: 66]
        <button onClick={handleDelete} style={{ color: 'red', marginLeft: '10px' }}>Delete Blog</button> [cite: 68]
      </div>
    </div>
  );
};

export default BlogDetails;