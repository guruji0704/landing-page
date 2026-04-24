import { useState } from 'react';
import LandingPage from './LandingPage';
import './global.css';

function App() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (userData) => {
    // Store user data in localStorage
    const users = JSON.parse(localStorage.getItem('przma_users') || '[]');
    users.push(userData);
    localStorage.setItem('przma_users', JSON.stringify(users));
    
    // Show success message
    setSubmitted(true);
    
    // Reset after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  if (submitted) {
    return (
      <div style={{
        width: '100vw',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(180deg, #0a0510 0%, #1a0a20 50%, #0a0510 100%)',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        <div style={{ 
          fontSize: '3rem',
          marginBottom: '1rem'
        }}>
          ✓
        </div>
        <div style={{ 
          fontSize: '1.5rem', 
          color: 'white',
          textAlign: 'center'
        }}>
          Thank you for your interest!
        </div>
        <div style={{ 
          fontSize: '1rem', 
          color: 'rgba(255, 255, 255, 0.6)',
          textAlign: 'center'
        }}>
          We'll be in touch soon.
        </div>
      </div>
    );
  }

  return <LandingPage onSubmit={handleSubmit} />;
}

export default App;
