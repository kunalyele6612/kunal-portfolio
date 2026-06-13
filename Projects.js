import React, { useEffect, useRef, useState } from 'react';

export default function Projects() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: 'BetterUptime-Website Monitoring Platform',
      desc: 'Website Monitoring Platform and uptime tracking platform.',
      tech: ['React', 'Node.js & Express Js', 'PostgreSQL'],
      emoji: '🖥️',
      color: '#6C63FF',
      github: '#',
      demo: '#',
    },
    {
      title: 'Space Exploration Website',
      desc: 'Explore planets, galaxies, and space missions through an immersive UI.',
      tech: ['HTML & CSS', 'REST API', 'JavaScript'],
      emoji: '🚀',
      color: '#FF6584',
      github: '#',
      demo: '#',
    },
    {
      title: 'Currency Converter Using AI Chatbot',
      desc: 'A smart currency converter that combines real-time exchange rates with an interactive AI chatbot experience.',
      tech: ['HTML & CSS', 'localStorage', 'javascript'],
      emoji: '💱',
      color: '#43E97B',
      github: '#',
      demo: '#',
    },
    {
      title: 'Encryption & Decryption System',
      desc: 'Encrypt and decrypt data securely with an intuitive interface',
      tech: ['java', 'HTML & CSS', 'Node.js'],
      emoji: '🔒',
      color: '#F7971E',
      github: '#',
      demo: '#',
    },
    {
      title: 'Smart AI Resume Analyzer & Builder',
      desc: 'An AI-powered resume analyzer that evaluates resumes, provides feedback, and suggests improvements to enhance job readiness.',
      tech: ['React', 'Angular', 'CSS'],
      emoji: '🤖',
      color: '#FA709A',
      github: '#',
      demo: '#',
    },
    {
      title: 'Portfolio Website',
      desc: 'This portfolio itself — built purely with React, no external libraries, custom animations.',
      tech: ['React', 'Angular', 'FormSpree'],
      emoji: '💼',
      color: '#4FACFE',
      github: '#',
      demo: '#',
    },
  ];

  return (
    <section id="projects" style={{
      padding: '7rem 2rem',
      background: '#0A0A0F',
    }} ref={ref}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <p style={{
          color: '#6C63FF', fontSize: '0.9rem', fontWeight: 600,
          letterSpacing: '0.2em', textTransform: 'uppercase',
          marginBottom: '0.5rem', textAlign: 'center',
        }}>What I've Built</p>
        <h2 style={{
          fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800,
          color: '#E8E8F0', textAlign: 'center', marginBottom: '1rem',
        }}>My <span style={{
          background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>Projects</span></h2>
        <p style={{ color: '#8080A0', textAlign: 'center', marginBottom: '4rem', fontSize: '1rem' }}>
          Here are some of my recent projects. Each one taught me something new.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.5rem',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 0.8s ease',
        }}>
          {projects.map((p, i) => (
            <div key={p.title} style={{
              background: '#111118',
              border: '1px solid rgba(108,99,255,0.12)',
              borderRadius: '16px', padding: '1.8rem',
              transition: 'all 0.3s ease',
              cursor: 'default',
              opacity: visible ? 1 : 0,
              transitionDelay: `${i * 0.08}s`,
              position: 'relative', overflow: 'hidden',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.borderColor = p.color + '44';
              e.currentTarget.style.boxShadow = `0 20px 40px rgba(0,0,0,0.3), 0 0 20px ${p.color}22`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(108,99,255,0.12)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            >
              {/* Top accent line */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
                background: `linear-gradient(90deg, ${p.color}, transparent)`,
              }} />

              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{p.emoji}</div>
              <h3 style={{ color: '#E8E8F0', fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.7rem' }}>
                {p.title}
              </h3>
              <p style={{ color: '#7070A0', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                {p.desc}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1.5rem' }}>
                {p.tech.map(t => (
                  <span key={t} style={{
                    padding: '4px 12px', borderRadius: '100px',
                    background: p.color + '18',
                    color: p.color, fontSize: '0.8rem', fontWeight: 600,
                    border: `1px solid ${p.color}33`,
                  }}>{t}</span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <a href={p.github} style={{
                  color: '#8080A0', fontSize: '0.9rem', textDecoration: 'none',
                  display: 'flex', alignItems: 'center', gap: '5px',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#E8E8F0'}
                onMouseLeave={e => e.currentTarget.style.color = '#8080A0'}
                >🐙 Code</a>
                <a href={p.demo} style={{
                  color: '#8080A0', fontSize: '0.9rem', textDecoration: 'none',
                  display: 'flex', alignItems: 'center', gap: '5px',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = p.color}
                onMouseLeave={e => e.currentTarget.style.color = '#8080A0'}
                >🚀 Live Demo</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
