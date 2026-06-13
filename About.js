import React, { useEffect, useRef, useState } from 'react';
import myPhoto from '../kkk.jpeg';

export default function About() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.2 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { number: '100%', label: 'Learning Mindset' },
    { number: '100%', label: 'Dedication' },
    { number: '8+', label: 'Projects Done' },
    { number: '5+', label: 'Technologies' },
  ];

  return (
    <section id="about" style={{
      padding: '7rem 2rem',
      background: '#0A0A0F',
    }} ref={ref}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <p style={{
          color: '#6C63FF', fontSize: '0.9rem', fontWeight: 600,
          letterSpacing: '0.2em', textTransform: 'uppercase',
          marginBottom: '0.5rem', textAlign: 'center',
        }}>Who I Am</p>
        <h2 style={{
          fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800,
          color: '#E8E8F0', textAlign: 'center', marginBottom: '4rem',
        }}>About <span style={{
          background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>Me</span></h2>

        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem',
          alignItems: 'center', opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 0.8s ease',
        }} className="about-grid">

          {/* Photo */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'relative', display: 'inline-block' }}>
              {/* Gradient ring */}
              <div style={{
                position: 'absolute', inset: '-4px', borderRadius: '32px',
                background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
                zIndex: 0,
              }} />
              <img
                src={myPhoto}
                alt="Profile"
                style={{
                  width: '280px', height: '320px',
                  borderRadius: '28px',
                  objectFit: 'cover', objectPosition: 'top',
                  position: 'relative', zIndex: 1,
                  display: 'block',
                  boxShadow: '0 0 60px rgba(108,99,255,0.25)',
                }}
              />
              <div style={{
                position: 'absolute', bottom: '-14px', right: '-14px', zIndex: 2,
                width: '70px', height: '70px', borderRadius: '14px',
                background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.8rem', boxShadow: '0 4px 20px rgba(108,99,255,0.5)',
              }}>⚡</div>
            </div>
          </div>

          {/* Text */}
          <div>
            <h3 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#E8E8F0', marginBottom: '1rem' }}>
              Passionate Frontend Developer &  Creative Problem Solver
            </h3>
            <p style={{ color: '#8080A0', lineHeight: 1.9, marginBottom: '1rem', fontSize: '1rem' }}>
              I'm a passionate Frontend Developer specializing in Angular & React.js and modern web technologies. I enjoy building responsive, user-friendly, and visually appealing web applications that solve real-world problems.

            </p>
            <p style={{ color: '#8080A0', lineHeight: 1.9, marginBottom: '2rem', fontSize: '1rem' }}>
              I love turning ideas into interactive digital experiences and continuously learning new technologies to improve my skills. My goal is to create impactful projects and grow as a full-stack developer.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {stats.map(s => (
                <div key={s.label} style={{
                  padding: '1.2rem', borderRadius: '12px',
                  background: 'rgba(108,99,255,0.07)',
                  border: '1px solid rgba(108,99,255,0.15)',
                  textAlign: 'center',
                }}>
                  <div style={{
                    fontSize: '2rem', fontWeight: 900,
                    background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  }}>{s.number}</div>
                  <div style={{ color: '#8080A0', fontSize: '0.85rem', marginTop: '4px' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  );
}
