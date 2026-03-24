import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function VerdictCard({ data, onSurvivalClick, survivalClicks }) {
  const isEasterEgg = survivalClicks >= 5;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        background: 'white',
        borderRadius: '20px',
        padding: '32px',
        boxShadow: '0 2px 16px rgba(79,124,255,0.07), 0 1px 4px rgba(0,0,0,0.04)',
        border: '1px solid rgba(99,137,255,0.15)',
        borderLeft: '4px solid #4F7CFF',
        display: 'flex',
        flexDirection: 'column',
        gap: '0',
      }}
    >
      {/* Header */}
      <div style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '10px',
        color: '#4F7CFF',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        marginBottom: '16px',
      }}>
        THE VERDICT
      </div>

      {/* Roast */}
      <p style={{
        fontFamily: 'Clash Display, sans-serif',
        fontSize: '22px',
        color: '#1A1F36',
        lineHeight: 1.3,
        marginBottom: '20px',
      }}>
        "{data.roast}"
      </p>

      {/* Diagnosis */}
      <div style={{
        background: '#FFF0F0',
        borderRadius: '12px',
        padding: '16px',
        marginBottom: '12px',
      }}>
        <div style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '10px',
          color: '#FF6B6B',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '6px',
        }}>
          YOUR WEBMD FEAR:
        </div>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '15px', color: '#FF6B6B', fontWeight: 600 }}>
          {data.diagnosis}
        </p>
      </div>

      {/* Debunk */}
      <div style={{
        background: '#E8FBF5',
        borderRadius: '12px',
        padding: '16px',
        marginBottom: '24px',
      }}>
        <div style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '10px',
          color: '#43C59E',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '6px',
        }}>
          ACTUALLY:
        </div>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '15px', color: '#1A1F36' }}>
          {data.debunk}
        </p>
      </div>

      {/* Survival odds */}
      <div style={{ textAlign: 'center', marginBottom: 24 }} onClick={onSurvivalClick}>
        {/* Circle bg + number wrapper — fixed size so it never bleeds */}
        <div style={{
          position: 'relative', display: 'inline-flex',
          alignItems: 'center', justifyContent: 'center',
          width: 130, height: 130, marginBottom: 12, cursor: 'pointer',
        }}>
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '50%',
            background: '#E8EEFF',
          }} />
          <span style={{
            position: 'relative', fontFamily: '"Clash Display", sans-serif',
            fontSize: 58, color: '#4F7CFF', lineHeight: 1,
          }}>
            {data.survival_odds}
          </span>
        </div>
        {/* Subtitle — always below, never overlapping */}
        <p style={{
          fontFamily: '"DM Sans", sans-serif', fontSize: 14,
          color: '#6B7A99', marginTop: 8,
        }}>
          {data.survival_subtitle}
        </p>
        <p style={{
          fontFamily: '"DM Sans", sans-serif', fontSize: 11,
          color: '#A0AABF', marginTop: 4,
        }}>
          (click 5× for a secret)
        </p>
        {survivalClicks > 0 && survivalClicks < 5 && (
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', color: '#A8C0FF', marginTop: '4px' }}>
            {5 - survivalClicks} more clicks...
          </div>
        )}
      </div>

      {/* Keystone habit */}
      <div style={{
        background: 'linear-gradient(135deg, #EEF2FF, #F8FAFF)',
        border: '2px solid #4F7CFF',
        borderRadius: '16px',
        padding: '20px',
        boxShadow: '0 0 0 3px rgba(79,124,255,0.12), 0 8px 32px rgba(79,124,255,0.15)',
      }}>
        <div style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '10px',
          color: '#4F7CFF',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '8px',
        }}>
          THE ONE THING TO FIX
        </div>
        <div style={{
          fontFamily: 'Clash Display, sans-serif',
          fontSize: '20px',
          color: '#1A1F36',
          marginBottom: '8px',
        }}>
          {data.keystone_habit}
        </div>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', color: '#6B7A99', lineHeight: 1.5 }}>
          {data.keystone_reason}
        </p>
      </div>

      {/* Share button */}
      <motion.button
        whileHover={{ y: -1, boxShadow: '0 4px 16px rgba(79,124,255,0.2)' }}
        whileTap={{ scale: 0.97 }}
        onClick={() => {
          const text = `I just got roasted by an AI doctor 💀\nMy survival odds: ${data.survival_odds}\nMy one thing to fix: ${data.keystone_habit}\nTry it at destruct.app`;
          navigator.clipboard.writeText(text).then(() => alert('Copied to clipboard!'));
        }}
        style={{
          marginTop: '20px',
          width: '100%',
          padding: '12px',
          borderRadius: '12px',
          background: 'transparent',
          border: '1.5px solid #D4DCFF',
          color: '#6B7A99',
          fontFamily: 'DM Sans, sans-serif',
          fontSize: '14px',
          fontWeight: 500,
          cursor: 'pointer',
          transition: 'all 0.2s',
        }}
      >
        Share my destruction 🔗
      </motion.button>
    </motion.div>
  );
}
