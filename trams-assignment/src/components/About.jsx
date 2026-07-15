import React from 'react';
import './About.css';

function About() {
  return (
    <section className="about-container">
      {/* 1st Missing Section: Tomorrow should be better */}
      <div className="about-row">
        <div className="about-text-left">
          <h2>
            <span className="highlight-yellow-thin">Tomorrow</span> should<br/>
            be better than <span className="highlight-green-thin">today</span>
          </h2>
          <p>
            We are a team of strategists, designers, communicators, researchers. 
            Together, we believe that progress only happens when you refuse to play things safe.
          </p>
          <a href="#" className="read-more">Read more &rarr;</a>
        </div>
        <div className="about-image-right">
          <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Team meeting" className="round-img-large" />
        </div>
      </div>

      {/* 2nd Missing Section: See how we can help */}
      <div className="about-row reverse">
        <div className="about-image-left">
          <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Team working" className="round-img-large" />
        </div>
        <div className="about-text-right">
          <h2>
            See how we can<br/>
            help you <span className="highlight-yellow-thin">progress</span>
          </h2>
          <p>
            We add a layer of fearless insights and action that allows change makers 
            to accelerate their progress in areas such as brand, design, digital products and social research.
          </p>
          <a href="#" className="read-more">Read more &rarr;</a>
        </div>
      </div>
    </section>
  );
}

export default About;