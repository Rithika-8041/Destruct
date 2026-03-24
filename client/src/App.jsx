import { useState, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';

import Hero from './components/Hero';
import ConfessionBooth from './components/ConfessionBooth';
import LoadingScreen from './components/LoadingScreen';
import ReasoningTrace from './components/ReasoningTrace';
import VerdictCard from './components/VerdictCard';
import HabitGraph from './components/HabitGraph';
import SevenDayPlan from './components/SevenDayPlan';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';

// SCREENS: 'landing' | 'confess' | 'loading' | 'reasoning' | 'results'

export default function App() {
  const [screen, setScreen] = useState('landing');
  const [habits, setHabits] = useState([]);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [survivalClicks, setSurvivalClicks] = useState(0);
  const [easterEgg, setEasterEgg] = useState(false);
  const confessRef = useRef(null);

  const scrollToConfess = () => {
    setScreen('confess');
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  const handleSubmit = async (selectedHabits) => {
    setHabits(selectedHabits);
    setScreen('loading');
    setError(null);
    window.scrollTo({ top: 0 });

    try {
      const API_URL = import.meta.env.VITE_API_URL || '';
      const res = await fetch(`${API_URL}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ habits: selectedHabits }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Analysis failed');

      setResults(data);
      setScreen('reasoning');
    } catch (err) {
      setError(err.message);
      setScreen('confess');
    }
  };

  const handleReasoningComplete = () => {
    setScreen('results');
    window.scrollTo({ top: 0 });

    // Confetti if survival odds > 60%
    if (results?.survival_odds) {
      const pct = parseInt(results.survival_odds.replace('%', ''), 10);
      if (pct > 60) {
        setTimeout(() => {
          confetti({
            particleCount: 120,
            spread: 80,
            origin: { y: 0.4 },
            colors: ['#4F7CFF', '#A8C0FF', '#43C59E', '#E8EEFF'],
          });
        }, 400);
      }
    }
  };

  const handleSurvivalClick = () => {
    setSurvivalClicks(c => {
      const next = c + 1;
      if (next >= 5) setEasterEgg(true);
      return next;
    });
  };

  const handleRestart = () => {
    setScreen('landing');
    setHabits([]);
    setResults(null);
    setError(null);
    setSurvivalClicks(0);
    setEasterEgg(false);
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      {/* Easter egg overlay */}
      <AnimatePresence>
        {easterEgg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="easter-egg-overlay"
            onClick={() => setEasterEgg(false)}
          >
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <div style={{
                fontFamily: 'Clash Display, sans-serif',
                fontSize: 'clamp(32px, 7vw, 56px)',
                color: '#1A1F36',
                marginBottom: '16px',
                lineHeight: 1.2,
              }}>
                YOU ARE FINE.
                <br />GO DRINK WATER.
              </div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '16px', color: '#6B7A99' }}>
                (click anywhere to dismiss)
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">

        {/* LANDING */}
        {screen === 'landing' && (
          <motion.div key="landing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Hero onBegin={scrollToConfess} />
            <HowItWorks />
            <Footer />
          </motion.div>
        )}

        {/* CONFESS */}
        {screen === 'confess' && (
          <motion.div key="confess" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {error && (
              <div style={{
                background: '#FFF0F0', border: '1px solid #FF6B6B', borderRadius: '12px',
                padding: '16px 24px', margin: '24px auto', maxWidth: '800px',
                fontFamily: 'DM Sans, sans-serif', color: '#FF6B6B', fontSize: '15px',
              }}>
                ⚠️ {error} — Please try again.
              </div>
            )}
            <ConfessionBooth onSubmit={handleSubmit} />
            <HowItWorks />
            <Footer />
          </motion.div>
        )}

        {/* LOADING */}
        {screen === 'loading' && (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <LoadingScreen />
          </motion.div>
        )}

        {/* REASONING TRACE */}
        {screen === 'reasoning' && results && (
          <motion.div
            key="reasoning"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ minHeight: '100vh', background: '#F0F4FF', padding: '80px 24px' }}
          >
            <div style={{ maxWidth: '860px', margin: '0 auto' }}>
              <div style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '12px',
                color: '#4F7CFF',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                marginBottom: '12px',
                textAlign: 'center',
              }}>
                STEP 02
              </div>
              <h2 style={{
                fontFamily: 'Clash Display, sans-serif',
                fontSize: 'clamp(32px, 5vw, 48px)',
                color: '#1A1F36',
                textAlign: 'center',
                marginBottom: '40px',
              }}>
                Analyzing Your Destruction
              </h2>

              <ReasoningTrace
                habitCount={habits.length}
                keystoneHabit={results.keystone_habit}
                onComplete={handleReasoningComplete}
              />
            </div>
          </motion.div>
        )}

        {/* RESULTS */}
        {screen === 'results' && results && (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ minHeight: '100vh', background: '#F0F4FF', padding: '60px 24px 0' }}
          >
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
              {/* Results header */}
              <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                <div style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '12px',
                  color: '#4F7CFF',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  marginBottom: '12px',
                }}>
                  STEP 03
                </div>
                <h2 style={{
                  fontFamily: 'Clash Display, sans-serif',
                  fontSize: 'clamp(36px, 6vw, 56px)',
                  color: '#1A1F36',
                }}>
                  Your Verdict
                </h2>
              </div>

              {/* 3-column grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '24px',
                marginBottom: '60px',
                alignItems: 'start',
              }}>
                {/* LEFT: Verdict Card */}
                <VerdictCard
                  data={results}
                  onSurvivalClick={handleSurvivalClick}
                  survivalClicks={survivalClicks}
                />

                {/* CENTER: Habit Graph */}
                {results.dependency_graph && (
                  <HabitGraph
                    data={results.dependency_graph}
                    keystoneHabit={results.keystone_habit}
                  />
                )}

                {/* RIGHT: 7-day plan */}
                {results.plan && (
                  <div style={{
                    background: 'white',
                    borderRadius: '20px',
                    padding: '24px',
                    boxShadow: '0 2px 16px rgba(79,124,255,0.07)',
                    border: '1px solid rgba(99,137,255,0.15)',
                  }}>
                    <SevenDayPlan plan={results.plan} />
                  </div>
                )}
              </div>

              {/* How it works */}
              <HowItWorks />

              {/* Restart button */}
              <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <motion.button
                  onClick={handleRestart}
                  whileHover={{ y: -2, boxShadow: '0 12px 40px rgba(79,124,255,0.3)' }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    background: '#4F7CFF',
                    color: 'white',
                    padding: '16px 40px',
                    borderRadius: '12px',
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: '16px',
                    fontWeight: 600,
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  ↑ Start Over
                </motion.button>
              </div>
            </div>
            <Footer />
          </motion.div>
        )}

      </AnimatePresence>
    </>
  );
}
