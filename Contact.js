import React, { useEffect, useRef, useState } from 'react';

export default function Contact() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.2 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    setLoading(true);
    const response = await fetch('https://formspree.io/f/mqeogwrj', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setLoading(false);
    if (response.ok) {
      setSent(true);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setSent(false), 4000);
    }
  };

  const contactLinks = [
    { label: 'Gmail', icon: '📧', href: 'mailto:your@email.com', value: 'kunalyele007@gmail.com' },
    { label: 'GitHub', icon: '🐙', href: 'https://github.com', value: 'github.com/kunalyele6612' },
    { label: 'LinkedIn', icon: '💼', href: 'https://linkedin.com', value: 'linkedin.com/in/kunalyele' },
    { label: 'Twitter', icon: '🐦', href: 'https://twitter.com', value: '@kunalyele' },
  ];

  const inputStyle = {
    width: '100%', padding: '0.9rem 1.1rem',
    background: 'rgba(108,99,255,0.06)',
    border: '1px solid rgba(108,99,255,0.2)',
    borderRadius: '10px', color: '#E8E8F0',
    fontSize: '1rem', fontFamily: 'Inter, sans-serif',
    outline: 'none', transition: 'border-color 0.2s',
    boxSizing: 'border-box',
  };

  return (
    <section id="contact" style={{
      padding: '7rem 2rem',
      background: 'linear-gradient(180deg, #0A0A0F 0%, #0D0D15 100%)',
    }} ref={ref}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <p style={{
          color: '#6C63FF', fontSize: '0.9rem', fontWeight: 600,
          letterSpacing: '0.2em', textTransform: 'uppercase',
          marginBottom: '0.5rem', textAlign: 'center',
        }}>Let's Talk</p>
        <h2 style={{
          fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800,
          color: '#E8E8F0', textAlign: 'center', marginBottom: '1rem',
        }}>Get In <span style={{
          background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>Touch</span></h2>
        <p style={{ color: '#8080A0', textAlign: 'center', marginBottom: '4rem' }}>
          Have a project in mind? I'd love to hear about it. Drop me a message!
        </p>

        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '4rem',
          opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 0.8s ease',
        }} className="contact-grid">

          <div>
            <h3 style={{ color: '#E8E8F0', fontSize: '1.2rem', fontWeight: 700, marginBottom: '2rem' }}>
              Find Me Online
            </h3>
            {contactLinks.map(link => (
              <a key={link.label} href={link.href} style={{
                display: 'flex', alignItems: 'center', gap: '1rem',
                padding: '1rem 1.2rem', borderRadius: '12px',
                background: 'rgba(108,99,255,0.06)',
                border: '1px solid rgba(108,99,255,0.12)',
                marginBottom: '1rem', textDecoration: 'none',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(108,99,255,0.12)';
                e.currentTarget.style.borderColor = 'rgba(108,99,255,0.35)';
                e.currentTarget.style.transform = 'translateX(5px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(108,99,255,0.06)';
                e.currentTarget.style.borderColor = 'rgba(108,99,255,0.12)';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
              >
                <span style={{ fontSize: '1.5rem' }}>{link.icon}</span>
                <div>
                  <div style={{ color: '#C0C0D8', fontWeight: 600, fontSize: '0.95rem' }}>{link.label}</div>
                  <div style={{ color: '#6060A0', fontSize: '0.8rem' }}>{link.value}</div>
                </div>
                <span style={{ marginLeft: 'auto', color: '#606080' }}>→</span>
              </a>
            ))}
          </div>

          <div style={{
            background: '#111118', padding: '2rem',
            borderRadius: '16px', border: '1px solid rgba(108,99,255,0.12)',
          }}>
            {sent ? (
              <div style={{
                textAlign: 'center', padding: '3rem 1rem',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem',
              }}>
                <div style={{ fontSize: '4rem' }}>🎉</div>
                <h3 style={{ color: '#6C63FF', fontSize: '1.3rem' }}>Message Sent!</h3>
                <p style={{ color: '#8080A0' }}>Thanks! I'll get back to you soon.</p>
              </div>
            ) : (
              <div>
                <div style={{ marginBottom: '1.2rem' }}>
                  <label style={{ color: '#9090B0', fontSize: '0.85rem', fontWeight: 600,
                    display: 'block', marginBottom: '6px', letterSpacing: '0.05em' }}>
                    YOUR NAME
                  </label>
                  <input
                    name="name" value={form.name} onChange={handleChange}
                    placeholder="Kunal Yele" style={inputStyle}
                    onFocus={e => e.target.style.borderColor = '#6C63FF'}
                    onBlur={e => e.target.style.borderColor = 'rgba(108,99,255,0.2)'}
                  />
                </div>
                <div style={{ marginBottom: '1.2rem' }}>
                  <label style={{ color: '#9090B0', fontSize: '0.85rem', fontWeight: 600,
                    display: 'block', marginBottom: '6px', letterSpacing: '0.05em' }}>
                    EMAIL ADDRESS
                  </label>
                  <input
                    name="email" value={form.email} onChange={handleChange}
                    type="email" placeholder="kunalyele007@gmail.com" style={inputStyle}
                    onFocus={e => e.target.style.borderColor = '#6C63FF'}
                    onBlur={e => e.target.style.borderColor = 'rgba(108,99,255,0.2)'}
                  />
                </div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ color: '#9090B0', fontSize: '0.85rem', fontWeight: 600,
                    display: 'block', marginBottom: '6px', letterSpacing: '0.05em' }}>
                    MESSAGE
                  </label>
                  <textarea
                    name="message" value={form.message} onChange={handleChange}
                    placeholder="Tell me about your project..." rows={5}
                    style={{ ...inputStyle, resize: 'vertical', minHeight: '120px' }}
                    onFocus={e => e.target.style.borderColor = '#6C63FF'}
                    onBlur={e => e.target.style.borderColor = 'rgba(108,99,255,0.2)'}
                  />
                </div>
                <button onClick={handleSubmit} disabled={loading} style={{
                  width: '100%', padding: '1rem',
                  background: 'linear-gradient(135deg, #6C63FF, #5a52e8)',
                  color: '#fff', border: 'none', borderRadius: '10px',
                  fontSize: '1rem', fontWeight: 700, cursor: 'pointer',
                  fontFamily: 'Inter, sans-serif',
                  boxShadow: '0 0 30px rgba(108,99,255,0.3)',
                  transition: 'all 0.2s',
                  opacity: loading ? 0.7 : 1,
                }}>
                  {loading ? 'Sending...' : 'Send Message 🚀'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
