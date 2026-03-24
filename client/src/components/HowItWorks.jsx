import { motion } from 'framer-motion';

const CARDS = [
  {
    header: 'UNIT 1 — KNOWLEDGE REPRESENTATION',
    lines: [
      '> Your habits form a State Space Graph',
      '> Each habit = a node in the graph',
      '> Dependencies = directed edges',
      '> Goal State = breaking the keystone habit',
      '> Initial State = your current habit profile',
    ],
  },
  {
    header: 'UNIT 2 — SEARCH ALGORITHM',
    lines: [
      '> BFS traversal runs from every node',
      '> Counts outgoing dependency edges',
      '> Node with highest score = root cause',
      '> This is your Keystone Habit',
      '> Complexity: O(V + E) where V=habits, E=links',
    ],
  },
  {
    header: 'UNIT 3 — INTELLIGENT AGENT',
    lines: [
      '> DESTRUCT = Goal-Based Rational Agent',
      '> Percept: your confessed habit profile',
      '> Knowledge Base: habit dependency rules',
      '> Reasoning: graph traversal + inference',
      '> Action: 7-day minimal intervention plan',
    ],
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" style={{
      background: '#1A1F36',
      borderRadius: '24px',
      padding: '48px',
      margin: '48px auto',
      maxWidth: '1100px',
    }}>
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h2 style={{
          fontFamily: 'Clash Display, sans-serif',
          fontSize: 'clamp(28px, 4vw, 36px)',
          color: 'white',
          marginBottom: '12px',
        }}>
          HOW THE AI WORKS
        </h2>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '16px', color: '#6B7A99' }}>
          The computer science behind your roast
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '24px',
      }}>
        {CARDS.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(168,192,255,0.15)',
              borderRadius: '16px',
              padding: '28px',
            }}
          >
            <div style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              color: '#4F7CFF',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: '20px',
              paddingBottom: '14px',
              borderBottom: '1px solid rgba(168,192,255,0.1)',
            }}>
              {card.header}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {card.lines.map((line, j) => (
                <div key={j} style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '13px',
                  color: '#A8C0FF',
                  lineHeight: 1.8,
                }}>
                  {line}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
