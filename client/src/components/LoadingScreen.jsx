import { useEffect, useState } from 'react';

const MESSAGES = [
  'Scanning your life choices...',
  'Cross-referencing with science...',
  'Judging you compassionately...',
  'Building your destruction map...',
  'Calculating survival odds...',
  'Almost ready...',
];

export default function LoadingScreen() {
  const [msgIndex, setMsgIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setMsgIndex(i => (i + 1) % MESSAGES.length);
        setVisible(true);
      }, 300);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      position: 'fixed', inset: 0, background: '#F0F4FF',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000,
    }}>
      {/* Glow */}
      <div style={{
        position: 'absolute',
        width: '300px', height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(79,124,255,0.15), transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Spinner container */}
      <div style={{ position: 'relative', width: '120px', height: '120px', marginBottom: '40px' }}>
        {/* Outer arc */}
        <svg
          className="spin-outer"
          style={{ position: 'absolute', inset: 0 }}
          width="120" height="120" viewBox="0 0 120 120"
        >
          <circle
            cx="60" cy="60" r="50"
            fill="none" stroke="#4F7CFF" strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="200 115"
          />
        </svg>

        {/* Inner arc */}
        <svg
          className="spin-inner"
          style={{ position: 'absolute', inset: '20px' }}
          width="80" height="80" viewBox="0 0 80 80"
        >
          <circle
            cx="40" cy="40" r="30"
            fill="none" stroke="#A8C0FF" strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="120 68"
          />
        </svg>

        {/* Center dot */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            width: '12px', height: '12px', borderRadius: '50%',
            background: '#4F7CFF',
            boxShadow: '0 0 16px rgba(79,124,255,0.5)',
          }} className="float-anim" />
        </div>
      </div>

      {/* Rotating message */}
      <div style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '16px',
        color: '#6B7A99',
        textAlign: 'center',
        transition: 'opacity 0.3s ease',
        opacity: visible ? 1 : 0,
        minHeight: '24px',
      }}>
        {MESSAGES[msgIndex]}
      </div>
    </div>
  );
}
