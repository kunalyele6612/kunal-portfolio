import React, { useState, useEffect } from 'react';

export default function Hero() {
  const roles = ['Frontend Developer', 'Angular Developer And React Developer', 'UI/UX Enthusiast', 'Problem Solver'];
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = isDeleting ? 60 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(current.slice(0, displayText.length + 1));
        if (displayText.length + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setDisplayText(current.slice(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="home" style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '0 2rem',
      background: 'radial-gradient(ellipse at 20% 50%, rgba(108,99,255,0.12) 0%, transparent 60%), #0A0A0F',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background Grid */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.04,
        backgroundImage: `linear-gradient(rgba(108,99,255,0.8) 1px, transparent 1px),
          linear-gradient(90deg, rgba(108,99,255,0.8) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }} />

      {/* Floating Orbs */}
      <div style={{
        position: 'absolute', width: '300px', height: '300px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(108,99,255,0.15) 0%, transparent 70%)',
        top: '10%', right: '10%', filter: 'blur(40px)',
        animation: 'float 6s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', width: '200px', height: '200px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,101,132,0.12) 0%, transparent 70%)',
        bottom: '15%', left: '5%', filter: 'blur(30px)',
        animation: 'float 8s ease-in-out infinite reverse',
      }} />

      <div style={{
        maxWidth: '800px', textAlign: 'center', position: 'relative',
        opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.8s ease',
      }}>
        <p style={{
          color: '#6C63FF', fontSize: '1.5rem', fontWeight: 600,
          letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem',
          opacity: visible ? 1 : 0, transition: 'opacity 0.8s ease 0.2s',
        }}>Welcome to my portfolio</p>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
          fontWeight: 900, lineHeight: 1.1, marginBottom: '1rem',
          color: '#E8E8F0',
        }}>
          Hi, I'm <span style={{
            background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>Kunal Yele</span>
        </h1>

        <h2 style={{
          fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
          fontWeight: 400, color: '#9090A8', marginBottom: '2rem',
          minHeight: '2.5rem',
        }}>
          I'm a{' '}
          <span style={{ color: '#6C63FF', fontWeight: 600 }}>{displayText}</span>
          <span style={{
            color: '#FF6584', fontWeight: 100,
            animation: 'blink 1s step-end infinite',
          }}></span>
        </h2>

        <p style={{
          fontSize: '1.1rem', color: '#7070A0', lineHeight: 1.8,
          maxWidth: '600px', margin: '0 auto 2.5rem',
        }}>
          I craft beautiful, performant web experiences with clean code and thoughtful design. 
          Turning complex problems into elegant solutions.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              background: 'linear-gradient(135deg, #6C63FF, #5a52e8)',
              color: '#fff', border: 'none', padding: '0.85rem 2rem',
              borderRadius: '8px', fontSize: '1rem', fontWeight: 600,
              cursor: 'pointer', fontFamily: 'Inter, sans-serif',
              boxShadow: '0 0 30px rgba(108,99,255,0.4)',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 0 40px rgba(108,99,255,0.6)';
            }}
            onMouseLeave={e => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 0 30px rgba(108,99,255,0.4)';
            }}
          >View My Work →</button>

          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              background: 'transparent',
              color: '#E8E8F0', border: '1px solid rgba(108,99,255,0.5)',
              padding: '0.85rem 2rem', borderRadius: '8px',
              fontSize: '1rem', fontWeight: 600, cursor: 'pointer',
              fontFamily: 'Inter, sans-serif', transition: 'all 0.2s',
            }}
            onMouseEnter={e => {
              e.target.style.borderColor = '#6C63FF';
              e.target.style.background = 'rgba(108,99,255,0.1)';
            }}
            onMouseLeave={e => {
              e.target.style.borderColor = 'rgba(108,99,255,0.5)';
              e.target.style.background = 'transparent';
            }}
          >Get In Touch</button>
        </div>

        {/* Scroll Indicator */}
        <div style={{
          position: 'absolute', bottom: '-80px', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          color: '#4040668', opacity: 0.5,
        }}>
          <span style={{ fontSize: '0.8rem', letterSpacing: '0.1em', color: '#606080' }}>SCROLL</span>
          <div style={{
            width: '1px', height: '50px',
            background: 'linear-gradient(to bottom, #6C63FF, transparent)',
            animation: 'scrollPulse 2s ease-in-out infinite',
          }} />
        </div>
      </div>

      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1 } 50% { opacity: 0 } }
        @keyframes float {
          0%, 100% { transform: translateY(0px) }
          50% { transform: translateY(-20px) }
        }
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.3; transform: scaleY(0.8) }
          50% { opacity: 1; transform: scaleY(1) }
        }
      `}</style>
    </section>
  );
}
