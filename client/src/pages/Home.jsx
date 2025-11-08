import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Toast from '../components/Toast';

export default function Home() {
  const slides = [
    'https://myfoodstory.com/wp-content/uploads/2021/10/Paneer-Butter-Masala-1-2.jpg',
    'https://ms-fox.pl/wp-content/uploads/2019/11/butter-chicken-1.jpg',
    'https://recipes.timesofindia.com/photo/53251884.cms',
    'https://realfood.tesco.com/media/images/RFO-1400x919-IcedCoffee-76221116-2565-4103-9899-89571028018e-0-1400x919.jpg'
  ];
  const [index, setIndex] = useState(0);
  const [message, setMessage] = useState('');
  const timerRef = useRef();

  useEffect(() => {
    timerRef.current = setInterval(() => setIndex(i => (i + 1) % slides.length), 3500);
    return () => clearInterval(timerRef.current);
  }, []);

  function showToast(msg) {
    setMessage(msg);
    setTimeout(() => setMessage(''), 1800);
  }

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1>Food Bite – Digital Pre-Order for College Events</h1>
            <p>In this website you can enjoy your meal on time. Pre-order from curated menus for fests, workshops, and cultural events.</p>
            <p className="page-subtitle">Perfect for workshops and cultural nights—grab combos, snacks, and beverages with quick pickup so you won’t miss a session or performance.</p>
            <div className="hero-cta">
              <Link className="btn btn-primary" to="/menu">Browse Menu</Link>
            </div>
          </div>
          <div className="hero-art">
            <div className="slider" id="heroSlider">
              <div className="slides">
                {slides.map((src, i) => (
                  <div className={i === index ? 'slide active' : 'slide'} key={src}>
                    <img className="img-guard" src={src} alt="slide" />
                  </div>
                ))}
              </div>
              <button className="slider-btn prev" aria-label="Previous slide" onClick={() => setIndex((index - 1 + slides.length) % slides.length)}>‹</button>
              <button className="slider-btn next" aria-label="Next slide" onClick={() => setIndex((index + 1) % slides.length)}>›</button>
              <div className="dots" id="heroDots">
                {slides.map((_, i) => (
                  <button key={i} className={i===index?'dot active':'dot'} aria-label={`Go to slide ${i+1}`} onClick={() => setIndex(i)} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      

      <Toast message={message} />
    </>
  );
}


