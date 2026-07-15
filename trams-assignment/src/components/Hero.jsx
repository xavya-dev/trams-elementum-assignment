import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <section className="hero-container">
      {/* Suttalu iro Floating Photos */}
      <img src="https://randomuser.me/api/portraits/men/32.jpg" className="avatar a1" alt="user" />
      <img src="https://randomuser.me/api/portraits/women/44.jpg" className="avatar a2" alt="user" />
      <img src="https://randomuser.me/api/portraits/men/46.jpg" className="avatar a3" alt="user" />
      <img src="https://randomuser.me/api/portraits/women/65.jpg" className="avatar a4" alt="user" />
      <img src="https://randomuser.me/api/portraits/men/22.jpg" className="avatar a5" alt="user" />

      {/* Main Text */}
      <h1 className="hero-title">
        The <span className="highlight-yellow">thinkers</span> and<br />
        doers were changing<br />
        the <span className="highlight-pink">status Quo</span> with
      </h1>
      <p className="hero-subtitle">
        We are a team of strategists, designers, communicators, researchers. Together,<br />
        we believe that progress only happens when you refuse to play things safe.
      </p>
    </section>
  );
}

export default Hero;