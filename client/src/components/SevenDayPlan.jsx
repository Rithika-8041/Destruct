import { motion } from 'framer-motion';

const DIFFICULTY_STYLES = {
  easy: { background: '#E8FBF5', color: '#43C59E' },
  medium: { background: '#FFF4E0', color: '#F5A623' },
  hard: { background: '#FFF0F0', color: '#FF6B6B' },
};

export default function SevenDayPlan({ plan }) {
  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <div style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '11px',
          color: '#4F7CFF',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '4px',
        }}>
          YOUR 7-DAY PLAN
        </div>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', color: '#6B7A99' }}>
          One tiny change. Maximum impact.
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {plan.map((item, i) => {
          const isFirst = i === 0;
          const diffStyle = DIFFICULTY_STYLES[item.difficulty?.toLowerCase()] || DIFFICULTY_STYLES.medium;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              style={{
                background: 'white',
                borderRadius: '14px',
                padding: '18px 20px',
                border: '1px solid rgba(99,137,255,0.12)',
                borderLeft: isFirst ? '4px solid #4F7CFF' : '1px solid rgba(99,137,255,0.12)',
                boxShadow: isFirst
                  ? '0 4px 20px rgba(79,124,255,0.12)'
                  : '0 1px 6px rgba(79,124,255,0.05)',
                position: 'relative',
              }}
            >
              {/* Top row */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{
                  fontFamily: 'Clash Display, sans-serif',
                  fontSize: '14px',
                  color: '#A8C0FF',
                }}>
                  DAY {item.day}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {isFirst && (
                    <span style={{
                      background: '#4F7CFF',
                      color: 'white',
                      fontFamily: 'DM Sans, sans-serif',
                      fontSize: '10px',
                      fontWeight: 600,
                      padding: '3px 10px',
                      borderRadius: '6px',
                    }}>
                      START HERE
                    </span>
                  )}
                  <span style={{
                    ...diffStyle,
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: '11px',
                    fontWeight: 600,
                    padding: '3px 10px',
                    borderRadius: '6px',
                    textTransform: 'uppercase',
                  }}>
                    {item.difficulty || 'medium'}
                  </span>
                </div>
              </div>

              {/* Action */}
              <div style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '15px',
                color: '#1A1F36',
                fontWeight: 600,
                marginBottom: '6px',
                lineHeight: 1.4,
              }}>
                {item.action}
              </div>

              {/* Why */}
              <div style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '12px',
                color: '#6B7A99',
                lineHeight: 1.6,
              }}>
                {item.why}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
