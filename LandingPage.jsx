import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './LandingPage.css';

const LandingPage = ({ onSubmit }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    phone: ''
  });
  const [currentScanner, setCurrentScanner] = useState(0);

  // 7 Core Filter Types
  const scanners = [
    { 
      name: 'Awareness', 
      color: '#d63030',
      darkColor: '#7a1515',
      description: 'Arrive fully in the present moment'
    },
    { 
      name: 'Response', 
      color: '#d69045',
      darkColor: '#7a5025',
      description: 'Navigate emotional reactions skillfully'
    },
    { 
      name: 'Discovery', 
      color: '#d6d645',
      darkColor: '#7a7a25',
      description: 'Explore all seven dimensions'
    },
    { 
      name: 'Release', 
      color: '#45d6ba',
      darkColor: '#257a6a',
      description: 'Sacred ritual for letting go'
    },
    { 
      name: 'Gratitude', 
      color: '#4590d6',
      darkColor: '#25507a',
      description: 'Count your blessings mindfully'
    },
    { 
      name: 'Insight', 
      color: '#9045d6',
      darkColor: '#50257a',
      description: 'Gain clarity and deeper vision'
    },
    { 
      name: 'Presence', 
      color: '#b0b0b0',
      darkColor: '#555555',
      description: 'Pure awareness of now'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentScanner((prev) => (prev + 1) % scanners.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const userData = {
      email: formData.email,
      phone: formData.phone,
      submittedAt: new Date().toISOString()
    };
    onSubmit(userData);
    setFormData({ email: '', phone: '' });
    setShowForm(false);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="landing-page" style={{
      '--current-scanner-color': scanners[currentScanner].color,
      '--current-scanner-dark': scanners[currentScanner].darkColor
    }}>
      {/* Energy Background */}
      <div className="scanner-background">
        <motion.div
          className="scanner-orb"
          animate={{
            background: `radial-gradient(circle, ${scanners[currentScanner].color}40, ${scanners[currentScanner].darkColor}20, transparent)`,
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 3.5, ease: "easeInOut" }}
        />
        <div className="scanner-particles">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 0.6, 0],
                scale: [0, 1, 0],
                y: [0, -100, -200]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeOut"
              }}
            />
          ))}
        </div>
      </div>

      {/* Navigation */}
      <motion.nav
        className="nav"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="nav-container">
          <div className="logo">
            <span className="logo-text">PRZMA</span>
            <span className="logo-subtitle">Perception Intelligence</span>
          </div>
          <button className="nav-cta" onClick={() => setShowForm(true)}>
            Get Early Access →
          </button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <motion.div
              className="scanner-indicator"
              key={currentScanner}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="scanner-circle" style={{ 
                background: `radial-gradient(circle at 35% 35%, ${scanners[currentScanner].color}, ${scanners[currentScanner].color}90)`,
                boxShadow: `0 10px 40px ${scanners[currentScanner].color}50, inset 0 -6px 20px rgba(0, 0, 0, 0.4)`
              }} />
              <div className="scanner-info">
                <span className="scanner-name">{scanners[currentScanner].name}</span>
              </div>
            </motion.div>

            <h1 className="hero-title">
              Choose Your
              <br />
              <span className="scanner-text">Perception Filter</span>
            </h1>

            <p className="hero-description">
              PRZMA helps you flourish your life with positive psychology tools 
              to filter and analyze your own mind perception of life.
            </p>

            <div className="hero-actions">
              <button className="btn-primary" onClick={() => setShowForm(true)}>
                Get Early Access
              </button>
              <button className="btn-secondary" onClick={() => {
                document.getElementById('scanners').scrollIntoView({ behavior: 'smooth' });
              }}>
                Learn More
              </button>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
          >
            <div className="scanner-mandala">
              {scanners.map((scanner, index) => (
                <motion.div
                  key={scanner.name}
                  className={`scanner-petal ${index === currentScanner ? 'active' : ''}`}
                  style={{
                    '--scanner-color': scanner.color,
                    '--scanner-rotation': `${(360 / 7) * index}deg`
                  }}
                  animate={{
                    scale: index === currentScanner ? 1.3 : 1,
                    opacity: index === currentScanner ? 1 : 0.4,
                    boxShadow: index === currentScanner 
                      ? `0 0 40px ${scanner.color}, 0 0 80px ${scanner.color}40`
                      : 'none'
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="petal-circle" style={{
                    background: `radial-gradient(circle at 35% 35%, ${scanner.color}, ${scanner.color}90)`,
                    boxShadow: `0 5px 20px ${scanner.color}40, inset 0 -3px 10px rgba(0, 0, 0, 0.3)`
                  }} />
                </motion.div>
              ))}
              <div className="mandala-center">
                <motion.div 
                  className="center-circle"
                  key={currentScanner}
                  animate={{ 
                    background: `radial-gradient(circle at 35% 35%, ${scanners[currentScanner].color}, ${scanners[currentScanner].color}90)`,
                    boxShadow: `0 15px 50px ${scanners[currentScanner].color}60, inset 0 -8px 25px rgba(0, 0, 0, 0.5)`,
                    rotate: 360 
                  }}
                  transition={{ 
                    background: { duration: 0.5 },
                    boxShadow: { duration: 0.5 },
                    rotate: { duration: 60, repeat: Infinity, ease: "linear" }
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scanners Section */}
      <section id="scanners" className="scanners-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Seven Core Filter Types</h2>
            <p className="section-subtitle">
              Transform your perception through seven dimensions
            </p>
          </motion.div>

          <div className="scanners-grid">
            {scanners.map((scanner, index) => (
              <motion.div
                key={scanner.name}
                className="scanner-card"
                style={{ '--card-color': scanner.color }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
              >
                <div className="scanner-card-glow"></div>
                <div className="scanner-card-circle" style={{
                  background: `radial-gradient(circle at 35% 35%, ${scanner.color}, ${scanner.color}90)`,
                  boxShadow: `0 10px 40px ${scanner.color}50, inset 0 -6px 20px rgba(0, 0, 0, 0.4)`
                }} />
                <h3 className="scanner-card-title">{scanner.name}</h3>
                <p className="scanner-card-description">
                  {scanner.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="scanner-count"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="count-box">
              <div className="count-number">60+</div>
              <div className="count-label">Unique Filters</div>
            </div>
            <p className="count-description">
              Each filter type includes multiple variations, giving you 
              over 60 unique paths to self-discovery and transformation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="experience-section">
        <div className="container">
          <motion.div
            className="experience-content"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <div className="experience-text">
              <h2 className="section-title">Perception Intelligence</h2>
              <p className="section-subtitle">
                Transform your mind's perspective
              </p>
              <p className="experience-description">
                Based on your mind visiting and you transform balancing through 
                our perception intelligence. Each filter guides you to see clearly, 
                respond wisely, and flourish in every dimension of life.
              </p>
            </div>
            <div className="experience-visual">
              <div className="experience-orb-container">
                <motion.div
                  className="experience-orb"
                  animate={{
                    background: `radial-gradient(circle, ${scanners[currentScanner].color}, ${scanners[currentScanner].darkColor}, transparent)`,
                    boxShadow: `0 0 120px ${scanners[currentScanner].color}60, inset 0 0 60px ${scanners[currentScanner].color}40`,
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <motion.div
                  className="experience-rings"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="experience-ring" style={{
                      width: `${200 + i * 60}px`,
                      height: `${200 + i * 60}px`,
                      border: `1px solid ${scanners[currentScanner].color}`,
                      opacity: 0.2 - i * 0.05
                    }} />
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="cta-title">Ready to Begin?</h2>
            <p className="cta-subtitle">
              Join the waitlist for early access
            </p>
            <button className="btn-primary btn-large" onClick={() => setShowForm(true)}>
              Get Early Access
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="logo-text">PRZMA</div>
              <p>Seven Dimensions • Perception Intelligence • One Path</p>
            </div>
            <div className="footer-links">
              <a href="#scanners">Filters</a>
              <a href="#about">About</a>
              <a href="#privacy">Privacy</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 PRZMA. Flourish your life with positive psychology.</p>
          </div>
        </div>
      </footer>

      {/* Contact Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowForm(false)}
          >
            <motion.div
              className="modal-content"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setShowForm(false)}>
                ×
              </button>

              <div className="auth-header">
                <h2>Get Early Access</h2>
                <p>Be the first to experience PRZMA</p>
              </div>

              <form onSubmit={handleSubmit} className="auth-form">
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 000-0000"
                    required
                  />
                </div>

                <button type="submit" className="btn-primary btn-full">
                  Join Waitlist
                </button>
              </form>

              <div className="auth-footer">
                <p style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.5)', textAlign: 'center' }}>
                  We'll notify you when PRZMA launches
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LandingPage;
