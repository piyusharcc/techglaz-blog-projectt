// Data fetch karne ke liye
export const getBlogs = () => {
    const data = localStorage.getItem('blogs');
    return data ? JSON.parse(data) : [];
};

// Naya blog save karne ke liye
export const saveBlog = (blog) => {
    const blogs = getBlogs();
    blogs.push(blog);
    localStorage.setItem('blogs', JSON.stringify(blogs));
};

// Blog delete karne ke liye
export const deleteBlog = (id) => {
    const blogs = getBlogs();
    const filteredBlogs = blogs.filter(blog => blog.id !== id);
    localStorage.setItem('blogs', JSON.stringify(filteredBlogs));
};