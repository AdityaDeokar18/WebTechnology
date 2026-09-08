import React from 'react';
import StudentCard from './StudentCard';

export default function App() {
  // Array catalog layout mimicking structural remote ingestion database pipelines
  const studentDirectory = [
    { id: 'st-01', name: 'Aarav Sharma', age: 21, course: 'Advanced Computer Architecture' },
    { id: 'st-02', name: 'Ananya Iyer', age: 22, course: 'Machine Learning Models' },
    { id: 'st-03', name: 'Kabir Mehta', age: 20, course: 'Web System Foundations' }
  ];

  return (
    <div style={appStyles.container}>
      <h1 style={appStyles.mainTitle}>Academic Matrix Registry</h1>
      
      <div style={appStyles.grid}>
        {studentDirectory.map(student => (
          <StudentCard 
            key={student.id} 
            name={student.name} 
            age={student.age} 
            course={student.course} 
          />
        ))}
      </div>
    </div>
  );
}

const appStyles = {
  container: {
    minHeight: '100vh',
    background: '#0f172a',
    padding: '2rem',
    fontFamily: 'system-ui, sans-serif',
  },
  mainTitle: {
    textAlign: 'center',
    color: '#f8fafc',
    fontSize: '2.25rem',
    marginBottom: '2rem',
  },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '1rem',
  }
};
