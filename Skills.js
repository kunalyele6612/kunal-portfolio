import React, { useEffect, useRef, useState } from 'react';

export default function Skills() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.2 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const skills = [
    { name: 'React JS', level: 90, icon: '⚛️' },
    { name: 'Angular', level: 95, icon: '🅰️' },
    { name: 'JavaScript', level: 85, icon: '🟨' },
    { name: 'Node.js', level: 70, icon: '🟢' },
    { name: 'Java', level: 80, icon: '☕' },
    { name: 'python', level: 75, icon: '🐍' },
  ];

  const tools = [
    { name: 'VS Code', icon: '💻' },
    { name: 'Figma', icon: '🎭' },
    { name: 'GitHub', icon: '🐙' },
    { name: 'Aws', icon: '☁️' },
    { name: 'MySql', icon: '🗄️' },
    { name: 'Postman', icon: '📬' },
  ];

  return (
    <section id="skills" style={{
      padding: '7rem 2rem',
      background: 'linear-gradient(180deg, #0A0A0F 0%, #0D0D15 100%)',
    }} ref={ref}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <p style={{
          color: '#6C63FF', fontSize: '0.9rem', fontWeight: 600,
          letterSpacing: '0.2em', textTransform: 'uppercase',
          marginBottom: '0.5rem', textAlign: 'center',
        }}>What I Know</p>
        <h2 style={{
          fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800,
          color: '#E8E8F0', textAlign: 'center', marginBottom: '4rem',
        }}>My <span style={{
          background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>Skills</span></h2>

        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem',
          opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 0.8s ease',
        }} className="skills-grid">
          {/* Skill Bars */}
          <div>
            <h3 style={{ color: '#E8E8F0', fontSize: '1.2rem', marginBottom: '2rem', fontWeight: 700 }}>
              Technical Skills
            </h3>
            {skills.map((skill, i) => (
              <div key={skill.name} style={{ marginBottom: '1.5rem' }}>
                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  marginBottom: '8px',
                }}>
                  <span style={{ color: '#E8E8F0', fontWeight: 500 }}>
                    {skill.icon} {skill.name}
                  </span>
                  <span style={{ color: '#6C63FF', fontWeight: 600 }}>{skill.level}%</span>
                </div>
                <div style={{
                  height: '8px', borderRadius: '100px',
                  background: 'rgba(108,99,255,0.1)',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    height: '100%', borderRadius: '100px',
                    background: `linear-gradient(90deg, #6C63FF, #FF6584)`,
                    width: visible ? `${skill.level}%` : '0%',
                    transition: `width 1s ease ${i * 0.1}s`,
                    boxShadow: '0 0 10px rgba(108,99,255,0.5)',
                  }} />
                </div>
              </div>
            ))}
          </div>

          {/* Tools Grid */}
          <div>
            <h3 style={{ color: '#E8E8F0', fontSize: '1.2rem', marginBottom: '2rem', fontWeight: 700 }}>
              Tools & Technologies
            </h3>
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem',
            }}>
              {tools.map((tool, i) => (
                <div key={tool.name} style={{
                  padding: '1.2rem', borderRadius: '12px',
                  background: 'rgba(108,99,255,0.06)',
                  border: '1px solid rgba(108,99,255,0.15)',
                  display: 'flex', alignItems: 'center', gap: '10px',
                  cursor: 'default',
                  transition: 'all 0.2s',
                  opacity: visible ? 1 : 0,
                  transitionDelay: `${i * 0.1}s`,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(108,99,255,0.15)';
                  e.currentTarget.style.borderColor = 'rgba(108,99,255,0.4)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(108,99,255,0.06)';
                  e.currentTarget.style.borderColor = 'rgba(108,99,255,0.15)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
                >
                  <span style={{ fontSize: '1.5rem' }}>{tool.icon}</span>
                  <span style={{ color: '#C0C0D8', fontWeight: 500, fontSize: '0.9rem' }}>{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
