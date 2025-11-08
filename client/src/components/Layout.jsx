import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const isActive = (to) => (pathname === to ? 'nav-link active' : 'nav-link');
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand" to="/">
            <span className="text-logo">Food Bite</span>
          </Link>
          <nav className="nav" id="nav">
            <Link className={isActive('/')} to="/">Home</Link>
            <Link className={isActive('/menu')} to="/menu">Menu</Link>
            <Link className={isActive('/order')} to="/order">My Order</Link>
            <Link className={isActive('/help')} to="/help">Help</Link>
          </nav>
          <button className="nav-toggle" id="navToggle" aria-label="Toggle navigation" onClick={() => {
            const nav = document.getElementById('nav');
            if (nav) nav.classList.toggle('show');
          }}>☰</button>
        </div>
      </header>

      <main>
        {children}
      </main>

    <footer className="site-footer">
      <div className="footer-inner">
        {/* About Section */}
        <div className="footer-col">
          <h3>Food Bite 🍽️</h3>
          <p>
            Food Bite is your digital food pre-ordering system for college events
            — skip the queue, order in advance, and enjoy your meal hassle-free!
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/menu">Menu</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/help">Help</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-col">
          <h4>Contact</h4>
          <p>📍 Ludhiana, Punjab, India</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ support@foodbite.com</p>
        </div>

        {/* Social Links */}
        <div className="footer-col">
          <h4>Follow Us</h4>
          <div className="footer-social">
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2025 Food Bite. All rights reserved. Built with ❤️ by <strong>My Team</strong>.
      </div>
    </footer>

    </>
  );
}


