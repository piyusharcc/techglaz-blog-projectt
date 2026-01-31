import React from 'react';

const About = () => {
  return (
    <div className="about-page" style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>About Me</h1>
      <p>Namaste! Main ek developer hoon jo naye tech concepts ko seekhne aur sikhane mein vishwas rakhta hoon[cite: 71].</p>
      
      <h3>Skills & Interests</h3>
      <ul>
        <li>ReactJS & JavaScript [cite: 72]</li>
        <li>UI/UX Design [cite: 72]</li>
        <li>Technical Writing [cite: 72]</li>
      </ul>

      <h3>Purpose of this Blog</h3>
      <p>Is blog ka maqsad apne knowledge ko share karna aur ReactJS ke real-world concepts jaise routing aur state management ko samajhna hai[cite: 73, 167].</p>

      <div style={{ marginTop: '30px', borderTop: '1px solid #ccc', paddingTop: '20px' }}>
        <h4>Contact Details</h4>
        <p>Email: contact@techglazlab.com [cite: 74]</p>
        <p>GitHub: github.com/yourusername [cite: 74]</p>
      </div>
    </div>
  );
};

export default About;