import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, width: '100%', zIndex: 1000,
      background: scrolled ? 'rgba(10,10,15,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(108,99,255,0.15)' : 'none',
      transition: 'all 0.3s ease',
      padding: '0 2rem',
    }}>
      <div style={{
        maxWidth: '1100px', margin: '0 auto',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        height: '70px',
      }}>
        <div style={{
          fontSize: '1.5rem', fontWeight: 900,
          background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          cursor: 'pointer',
        }} onClick={() => scrollTo('home')}>
          &lt;Kunal Builds 007 /&gt;
        </div>

        {/* Desktop Links */}
        <ul style={{
          display: 'flex', gap: '2.5rem', listStyle: 'none',
          margin: 0, padding: 0,
        }} className="desktop-nav">
          {navLinks.map(link => (
            <li key={link}>
              <button onClick={() => scrollTo(link)} style={{
                background: 'none', border: 'none', color: '#E8E8F0',
                fontSize: '0.95rem', fontWeight: 500, cursor: 'pointer',
                fontFamily: 'Inter, sans-serif', letterSpacing: '0.02em',
                padding: '4px 0', position: 'relative',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.target.style.color = '#6C63FF'}
              onMouseLeave={e => e.target.style.color = '#E8E8F0'}
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{
          display: 'none', background: 'none', border: 'none',
          color: '#E8E8F0', fontSize: '1.5rem', cursor: 'pointer',
        }} className="hamburger">☰</button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(10,10,15,0.98)', padding: '1rem 2rem',
          borderTop: '1px solid rgba(108,99,255,0.2)',
        }}>
          {navLinks.map(link => (
            <button key={link} onClick={() => scrollTo(link)} style={{
              display: 'block', background: 'none', border: 'none',
              color: '#E8E8F0', fontSize: '1.1rem', padding: '0.8rem 0',
              cursor: 'pointer', fontFamily: 'Inter, sans-serif', width: '100%', textAlign: 'left',
            }}>{link}</button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
