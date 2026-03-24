import { useEffect, useState } from 'react';

const LINES = [
  (n) => `> Parsing ${n} confessed habits...`,
  (n, e) => `> Building dependency graph: ${n} nodes, ${e} edges`,
  () => '> Running BFS traversal to find root nodes...',
  () => '> Calculating outgoing dependency scores...',
  (n, e, k) => `> Keystone node identified: ${k}`,
  () => '> Generating 7-day intervention plan...',
  () => '> Debunking catastrophic self-diagnoses...',
  () => '> Analysis complete. Brace yourself.',
];

export default function ReasoningTrace({ habitCount, keystoneHabit, onComplete }) {
  const [lines, setLines] = useState([]);
  const [activeLine, setActiveLine] = useState(0);
  const [done, setDone] = useState(false);

  const edgeCount = Math.floor(habitCount * 1.6);

  const getLine = (idx) => {
    const fn = LINES[idx];
    return fn(habitCount, edgeCount, keystoneHabit || '...');
  };

  useEffect(() => {
    if (activeLine >= LINES.length) {
      setDone(true);
      const t = setTimeout(() => onComplete?.(), 1200);
      return () => clearTimeout(t);
    }

    const delay = activeLine === 0 ? 300 : 600;
    const t = setTimeout(() => {
      setLines(prev => [...prev, { text: getLine(activeLine), complete: false }]);
      // Mark previous line as complete
      if (activeLine > 0) {
        setLines(prev => prev.map((l, i) => i === activeLine - 1 ? { ...l, complete: true } : l));
      }
      setActiveLine(a => a + 1);
    }, delay);
    return () => clearTimeout(t);
  }, [activeLine]);

  useEffect(() => {
    // Mark the last line complete after a short wait
    if (done && lines.length > 0) {
      setLines(prev => prev.map((l, i) => i === prev.length - 1 ? { ...l, complete: true } : l));
    }
  }, [done]);

  return (
    <div style={{
      background: '#1A1F36',
      borderRadius: '20px',
      margin: '0 auto 40px',
      maxWidth: '800px',
      padding: '32px 40px',
    }}>
      <div style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '11px',
        color: '#4F7CFF',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        marginBottom: '24px',
        paddingBottom: '16px',
        borderBottom: '1px solid rgba(168,192,255,0.1)',
      }}>
        AI REASONING
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {lines.map((line, idx) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
            {/* Status icon */}
            <span style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '14px',
              color: line.complete ? '#43C59E' : 'transparent',
              minWidth: '16px',
              transition: 'color 0.3s',
              marginTop: '1px',
            }}>
              {line.complete ? '✓' : '○'}
            </span>

            {/* Line text */}
            <span style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '13px',
              color: '#A8C0FF',
              lineHeight: 1.6,
              flex: 1,
            }}>
              {line.text}
              {/* Blinking cursor on last active line */}
              {idx === lines.length - 1 && !done && (
                <span className="blink-cursor" style={{ color: '#4F7CFF', marginLeft: '2px' }}>▋</span>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
