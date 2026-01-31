import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getBlogs } from '../utils/localStorage';
import BlogCard from '../components/BlogCard';

const Home = () => {
  const [latestBlogs, setLatestBlogs] = useState([]);

  useEffect(() => {
    const data = getBlogs();
    // Sirf last ke 3 blogs dikhane ke liye [cite: 27]
    setLatestBlogs(data.slice(-3).reverse());
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section [cite: 26] */}
      <section style={{ textAlign: 'center', padding: '50px 20px', background: '#f4f4f4' }}>
        <h1>Welcome to Techglaz Lab</h1>
        <p>Main ek passionate blogger hoon jo tech aur lifestyle ke baare mein likhta hoon.</p>
        <Link to="/create">
          <button style={{ padding: '10px 20px', cursor: 'pointer' }}>Write a Blog</button>
        </Link>
      </section>

      {/* Latest Blogs Section [cite: 27] */}
      <section style={{ padding: '40px 20px' }}>
        <h2>Latest Blogs</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '20px' }}>
          {latestBlogs.length > 0 ? (
            latestBlogs.map(blog => <BlogCard key={blog.id} blog={blog} />)
          ) : (
            <p>Abhi koi blog nahi hai.</p>
          )}
        </div>
        <div style={{ marginTop: '20px' }}>
          <Link to="/blogs">View All Blogs</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;