import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = [
  {
    id: 'sleep', label: 'SLEEP', icon: '🌙',
    habits: [
      'Sleep less than 6 hours', 'Irregular sleep schedule', 'Phone in bed',
      'No morning routine', 'Sleep after 2am', 'Nap more than 2 hours daily',
      'Can\'t sleep without TV/music', 'Wake up multiple times at night',
      'No blackout curtains or dark room', 'Snooze alarm 3+ times'
    ]
  },
  {
    id: 'food', label: 'FOOD', icon: '🍔',
    habits: [
      'Skip breakfast', 'Junk food daily', 'Drink less than 2L water',
      'Eat after 10pm', 'No fruits or vegetables', 'Order food daily',
      'Eat while watching screens', 'Skip meals and then overeat',
      'Zero meal planning', 'Eat the same 3 foods every day',
      'Drink soda daily', 'No home cooked meals', 'Eat when bored not hungry'
    ]
  },
  {
    id: 'movement', label: 'MOVEMENT', icon: '⚡',
    habits: [
      'Zero exercise', 'Sit for 8+ hours', 'No daily walks',
      'Never stretch', 'Take elevator always', 'Drive everywhere under 1km',
      'Haven\'t broken a sweat in weeks', 'No physical hobby whatsoever',
      'Back/neck pain from posture', 'Screen time over 8 hours daily'
    ]
  },
  {
    id: 'mind', label: 'MIND', icon: '🧠',
    habits: [
      'Doom scroll 3+ hours', 'Ignore high stress', 'No social connection',
      'Skip medications', 'Bottle up emotions', 'No hobbies or creative outlet',
      'Constantly compare yourself to others', 'Negative self-talk daily',
      'No journaling or self-reflection', 'Anxiety ignored for months',
      'No time spent in nature', 'Work on weekends always',
      'Can\'t sit in silence for 5 minutes'
    ]
  },
  {
    id: 'work', label: 'WORK', icon: '💼',
    habits: [
      'No breaks between work sessions', 'Work from bed',
      'Skip lunch to work', 'Check emails first thing in morning',
      'No clear work/life boundary', 'Meetings during every meal',
      'Reply to messages after midnight', 'No vacation in over a year',
      'Procrastinate then panic', 'Multitask everything'
    ]
  },
  {
    id: 'social', label: 'SOCIAL', icon: '👥',
    habits: [
      'Cancel plans regularly', 'Only communicate via text',
      'No meaningful friendships maintained', 'Avoid phone calls completely',
      'Haven\'t made a new friend in years', 'Always say yes to avoid conflict',
      'Spend weekends completely alone', 'No family contact in weeks',
      'Compare your life to social media', 'Feel lonely but do nothing about it'
    ]
  },
  {
    id: 'hygiene', label: 'HYGIENE', icon: '🚿',
    habits: [
      'Irregular shower schedule', 'Sleep in clothes worn all day',
      'Don\'t brush teeth before bed', 'Never floss',
      'Wear same clothes multiple days', 'Messy living space always',
      'Never clean phone/laptop screen', 'Drink from unwashed cups'
    ]
  },
];

export default function ConfessionBooth({ onSubmit }) {
  const [selected, setSelected] = useState(new Set());
  const [isSticky, setIsSticky] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggle = (habit) => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(habit)) next.delete(habit);
      else next.add(habit);
      return next;
    });
  };

  return (
    <section id="confess" style={{ background: '#F8FAFF', padding: '80px 0' }}>
      {/* Sticky counter */}
      <AnimatePresence>
        {isSticky && (
          <motion.div
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            style={{
              position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
              background: 'rgba(255,255,255,0.95)',
              backdropFilter: 'blur(12px)',
              borderBottom: '1px solid rgba(79,124,255,0.1)',
              padding: '12px 40px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}
          >
            <div style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '28px', color: '#4F7CFF' }}>
              {selected.size} HABITS SELECTED
            </div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', color: '#6B7A99' }}>
              the more honest you are, the better the AI
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ marginBottom: '60px' }}>
          <div style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '12px',
            color: '#4F7CFF',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}>
            STEP 01
          </div>
          <h2 style={{
            fontFamily: 'Clash Display, sans-serif',
            fontSize: 'clamp(36px, 6vw, 56px)',
            color: '#1A1F36',
            marginBottom: '12px',
          }}>
            Confess Your Habits
          </h2>
          <p style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '18px',
            fontStyle: 'italic',
            color: '#6B7A99',
          }}>
            Select everything that applies. No judgment. (okay, some judgment.)
          </p>
        </div>

        {/* Categories */}
        {CATEGORIES.map((cat, ci) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: ci * 0.08, duration: 0.5 }}
            style={{ marginBottom: '48px' }}
          >
            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              marginBottom: '16px',
            }}>
              <span style={{ fontSize: '18px' }}>{cat.icon}</span>
              <span style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '12px',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#4F7CFF',
                fontWeight: 600,
              }}>
                {cat.label}
              </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {cat.habits.map((habit) => {
                const isSelected = selected.has(habit);
                return (
                  <motion.button
                    key={habit}
                    onClick={() => toggle(habit)}
                    className="habit-pill"
                    animate={isSelected ? {
                      scale: [1, 1.06, 1.04],
                      transition: { type: 'spring', stiffness: 400, damping: 10 }
                    } : { scale: 1 }}
                    style={{
                      background: isSelected ? '#4F7CFF' : 'white',
                      color: isSelected ? 'white' : '#1A1F36',
                      border: `1.5px solid ${isSelected ? '#4F7CFF' : '#D4DCFF'}`,
                      borderRadius: '999px',
                      padding: '10px 20px',
                      fontFamily: 'DM Sans, sans-serif',
                      fontSize: '14px',
                      cursor: 'pointer',
                      boxShadow: isSelected ? '0 4px 16px rgba(79,124,255,0.3)' : 'none',
                      transition: 'all 0.2s ease',
                    }}
                    whileHover={{ scale: isSelected ? 1.04 : 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {habit}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        ))}

        {/* Non-sticky counter */}
        <div style={{
          textAlign: 'center',
          marginBottom: '32px',
          fontFamily: 'Clash Display, sans-serif',
          fontSize: '32px',
          color: '#4F7CFF',
        }}>
          {selected.size} HABITS SELECTED
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', color: '#6B7A99', marginTop: '4px' }}>
            the more honest you are, the better the AI
          </div>
        </div>

        {/* Submit */}
        <motion.button
          onClick={() => selected.size > 0 && onSubmit([...selected])}
          disabled={selected.size === 0}
          className="btn-press"
          whileHover={selected.size > 0 ? { y: -2, background: '#4F7CFF' } : {}}
          whileTap={selected.size > 0 ? { scale: 0.97 } : {}}
          style={{
            width: '100%',
            padding: '18px',
            borderRadius: '14px',
            background: '#1A1F36',
            color: 'white',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '18px',
            fontWeight: 600,
            border: 'none',
            cursor: selected.size === 0 ? 'not-allowed' : 'pointer',
            opacity: selected.size === 0 ? 0.4 : 1,
            transition: 'all 0.2s ease',
          }}
        >
          ANALYZE MY DESTRUCTION →
        </motion.button>
      </div>
    </section>
  );
}
