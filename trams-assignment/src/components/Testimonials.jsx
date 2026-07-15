import React from 'react';
import './Testimonials.css';

function Testimonials() {
  return (
    <section className="testimonials-container">
      {/* Suttalu iro Floating Photos (Random Images) */}
      <img src="https://randomuser.me/api/portraits/men/11.jpg" className="test-avatar t1" alt="user" />
      <img src="https://randomuser.me/api/portraits/women/12.jpg" className="test-avatar t2" alt="user" />
      <img src="https://randomuser.me/api/portraits/men/13.jpg" className="test-avatar t3" alt="user" />
      <img src="https://randomuser.me/api/portraits/women/14.jpg" className="test-avatar t4" alt="user" />
      <img src="https://randomuser.me/api/portraits/men/15.jpg" className="test-avatar t5" alt="user" />
      <img src="https://randomuser.me/api/portraits/men/33.jpg" className="test-avatar t6" alt="user" />

      {/* Main Title */}
      <h2 className="testimonials-title">
        What our customer<br />
        <span className="highlight-gradient">says</span> <span className="underline-dark">About Us</span>
      </h2>

      {/* Review Box */}
      <div className="quote-box">
        <span className="quote-icon left-quote">“</span>
        <p className="quote-text">
          Elementum delivered the site within the timeline as they requested. In the end, the client found a 50% increase in traffic within days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable.
        </p>
        <span className="quote-icon right-quote">”</span>
      </div>
    </section>
  );
}

export default Testimonials;