import React from 'react';

export default function Footer() {
  return (
    <footer style={{
      padding: '2.5rem 2rem',
      background: '#080810',
      borderTop: '1px solid rgba(108,99,255,0.1)',
      textAlign: 'center',
    }}>
      <div style={{
        fontSize: '1.3rem', fontWeight: 900,
        background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        marginBottom: '0.8rem',
      }}>
        &lt;Kunal Builds 007 /&gt;
      </div>
      <p style={{ color: '#5050708', fontSize: '0.9rem' }}>
        Built with ❤️ using Angular & React JS &nbsp;·&nbsp; {new Date().getFullYear()}
      </p>
    </footer>
  );
}
