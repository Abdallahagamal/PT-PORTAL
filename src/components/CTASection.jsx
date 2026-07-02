import React, { useState } from 'react';

export default function CTASection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    experience: 'Intermediate',
    sbd: '',
    goals: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsModalOpen(false);
      setFormData({ name: '', email: '', experience: 'Intermediate', sbd: '', goals: '' });
    }, 2500);
  };

  return (
    <section className="cta-section" id="start">
      <div className="cta-glass">
        <h2>ARE YOU READY TO JOIN <span>ATLANTIS?</span></h2>
        <p>Applications for cycle eight are now open. Only 12 roster spots available to ensure coach availability.</p>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
          Apply for Coaching
        </button>
      </div>

      {/* Interactive Application Modal */}
      {isModalOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 200,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(8, 7, 10, 0.85)',
          backdropFilter: 'blur(12px)',
          padding: '20px'
        }}>
          <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '540px',
            background: 'linear-gradient(160deg, rgba(140, 20, 32, 0.25), rgba(14, 12, 16, 0.95))',
            border: '1px solid var(--glass-border)',
            borderRadius: '24px',
            padding: '40px 32px',
            boxShadow: '0 30px 80px rgba(0, 0, 0, 0.8)',
            textAlign: 'left'
          }}>
            {/* Close Button */}
            <button 
              onClick={() => setIsModalOpen(false)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '24px',
                background: 'transparent',
                border: 'none',
                color: 'var(--smoke)',
                fontSize: '24px',
                cursor: 'pointer',
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.color = 'var(--bone)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--smoke)'}
            >
              &times;
            </button>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit}>
                <div className="mono" style={{ color: 'var(--ember-2)', fontSize: '11px', marginBottom: '8px' }}>
                  Coaching Application
                </div>
                <h3 className="display" style={{ fontSize: '36px', marginBottom: '24px', color: 'var(--bone)' }}>
                  Enter Atlantis
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--smoke)', marginBottom: '6px', textTransform: 'uppercase' }}>Full Name</label>
                    <input 
                      type="text" 
                      name="name" 
                      required 
                      value={formData.name} 
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        background: 'rgba(237, 232, 224, 0.05)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: '8px',
                        color: 'var(--bone)',
                        outline: 'none',
                        fontSize: '14px'
                      }} 
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--smoke)', marginBottom: '6px', textTransform: 'uppercase' }}>Email Address</label>
                    <input 
                      type="email" 
                      name="email" 
                      required 
                      value={formData.email} 
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        background: 'rgba(237, 232, 224, 0.05)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: '8px',
                        color: 'var(--bone)',
                        outline: 'none',
                        fontSize: '14px'
                      }} 
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: 'var(--smoke)', marginBottom: '6px', textTransform: 'uppercase' }}>Exp Level</label>
                      <select 
                        name="experience" 
                        value={formData.experience} 
                        onChange={handleInputChange}
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          background: 'var(--black-2)',
                          border: '1px solid var(--glass-border)',
                          borderRadius: '8px',
                          color: 'var(--bone)',
                          outline: 'none',
                          fontSize: '14px'
                        }}
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: 'var(--smoke)', marginBottom: '6px', textTransform: 'uppercase' }}>SBD Total (lbs/kg)</label>
                      <input 
                        type="text" 
                        name="sbd" 
                        placeholder="e.g. 1100 lbs"
                        value={formData.sbd} 
                        onChange={handleInputChange}
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          background: 'rgba(237, 232, 224, 0.05)',
                          border: '1px solid var(--glass-border)',
                          borderRadius: '8px',
                          color: 'var(--bone)',
                          outline: 'none',
                          fontSize: '14px'
                        }} 
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--smoke)', marginBottom: '6px', textTransform: 'uppercase' }}>Primary Goals</label>
                    <textarea 
                      name="goals" 
                      rows="3" 
                      placeholder="What are you training for?"
                      value={formData.goals} 
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        background: 'rgba(237, 232, 224, 0.05)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: '8px',
                        color: 'var(--bone)',
                        outline: 'none',
                        fontSize: '14px',
                        resize: 'none'
                      }} 
                    />
                  </div>
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '28px', padding: '16px' }}>
                  Submit Application
                </button>
              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚡</div>
                <h3 className="display" style={{ fontSize: '32px', color: 'var(--bone)', marginBottom: '12px' }}>
                  Application Received
                </h3>
                <p style={{ color: 'var(--smoke)', fontSize: '15px', lineHeight: '1.6' }}>
                  Welcome to Atlantis. We are reviewing your application and will reach out via email within 24 hours.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
