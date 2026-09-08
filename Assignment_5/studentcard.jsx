import React, { useState } from 'react';

/**
 * Presentational Data Display Container Component
 * @param {Object} props Core data attributes sent down by parent layout structures
 * @param {string} props.name Student identity moniker text
 * @param {number} props.age Structural chronological numeric value
 * @param {string} props.course Enrolled institutional pipeline classification title
 */
export default function StudentCard({ name, age, course }) {
  // Isolated structural counter monitoring framework state
  const [creditCounter, setCreditCounter] = useState(0);

  /**
   * Safe operational mutation wrapper parsing increment adjustments
   */
  const handleIncrement = () => {
    setCreditCounter(prevCount => prevCount + 1);
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.header}>{name}</h2>
      
      <div style={styles.infoGroup}>
        <p style={styles.text}><strong>Age Assignment:</strong> {age} years</p>
        <p style={styles.text}><strong>Course Domain:</strong> {course}</p>
      </div>

      <div style={styles.counterSection}>
        <p style={styles.counterText}>
          Completed Modules Tracker: <span style={styles.badge}>{creditCounter}</span>
        </p>
        <button style={styles.button} onClick={handleIncrement}>
          Increment Metric
        </button>
      </div>
    </div>
  );
}

// Inline Encapsulated CSS Styling Blueprint Configurations Matrix
const styles = {
  card: {
    background: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    padding: '1.5rem',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    maxWidth: '320px',
    margin: '1rem',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  header: {
    margin: '0 0 1rem 0',
    color: '#1e293b',
    fontSize: '1.5rem',
    borderBottom: '2px solid #3b82f6',
    paddingBottom: '0.5rem',
  },
  infoGroup: {
    marginBottom: '1.5rem',
  },
  text: {
    margin: '0.5rem 0',
    color: '#475569',
    fontSize: '1rem',
  },
  counterSection: {
    background: '#f8fafc',
    padding: '1rem',
    borderRadius: '8px',
    textAlign: 'center',
    border: '1px solid #edf2f7',
  },
  counterText: {
    margin: '0 0 0.75rem 0',
    color: '#334155',
    fontWeight: '500',
  },
  badge: {
    background: '#3b82f6',
    color: '#ffffff',
    padding: '0.2rem 0.6rem',
    borderRadius: '9999px',
    fontWeight: 'bold',
    fontSize: '0.9rem',
  },
  button: {
    background: '#10b981',
    color: '#ffffff',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    fontSize: '0.9rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
};
