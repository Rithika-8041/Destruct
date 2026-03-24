export default function Footer() {
  // EKG path
  const ekgPath = "M0,20 L40,20 L50,5 L60,35 L70,5 L80,20 L100,20 L110,15 L120,25 L130,20 L300,20";

  return (
    <footer style={{
      background: '#F8FAFF',
      borderTop: '1px solid rgba(79,124,255,0.1)',
      padding: '40px',
    }}>
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '20px',
      }}>
        {/* Logo */}
        <div style={{
          fontFamily: 'Clash Display, sans-serif',
          fontSize: '24px',
          color: '#1A1F36',
          fontWeight: 700,
        }}>
          DESTRUCT
        </div>

        {/* EKG Heartbeat */}
        <div style={{ display: 'flex', alignItems: 'center', opacity: 0.55 }}>
          <svg width="300" height="40" viewBox="0 0 300 40">
            <path
              d={ekgPath}
              fill="none"
              stroke="#4F7CFF"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ekg-line"
              style={{
                strokeDasharray: '1000',
                strokeDashoffset: '0',
              }}
            />
          </svg>
        </div>

        {/* Credit */}
        <div style={{
          fontFamily: 'DM Sans, sans-serif',
          fontSize: '13px',
          color: '#6B7A99',
          textAlign: 'right',
        }}>
          21CSC206T — Artificial Intelligence | Mini Project
        </div>
      </div>
    </footer>
  );
}
