import React from 'react';
import './Card.css';
import profile from '../profile.png';
import Typewriter from './Typewriter';
import cardBg from '../background.jpg';

function Card() {
  return (
    <section
      className="card-container"
      id="home"
      aria-labelledby="hero-heading"
      style={{ "--hero-image": `url(${cardBg})` }}
    >
      <div className="hero-inner">
        <div className="texts" id="about">
          <p className="hero-kicker">Full-stack developer based in Nepal</p>
          <h1 className="name" id="hero-heading">Thoughtful digital experiences, built for people.</h1>
          <p className="role">
            I’m Bed Prasad Pokharel, a <Typewriter /> who cares about the details—from the first interaction to the last line of code.
          </p>
          <p className="description">
            I build modern web applications with React, JavaScript, and Node.js. My focus is clear interfaces, useful products, and dependable engineering.
          </p>
          <a className="hero-link" href="#projects">
            Explore my work <span aria-hidden="true">↘</span>
          </a>
        </div>
        <div className="photo">
          <img
            src={profile}
            alt="Bed Prasad Pokharel in front of the World Peace Pagoda in Pokhara"
            loading="eager"
            fetchPriority="high"
          />
          <p className="photo-caption">Based in Nepal. Building for the web.</p>
        </div>
      </div>
    </section>
  );
}

export default Card;