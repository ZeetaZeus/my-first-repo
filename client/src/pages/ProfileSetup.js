import React, { useState } from 'react';
import api from '../services/api';
import '../styles/ProfileSetup.css';

function ProfileSetup({ onProfileCreated }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    biography: '',
    lifeEvents: [],
    preferences: {}
  });
  const [newEvent, setNewEvent] = useState({
    year: '',
    title: '',
    description: '',
    impact: 'medium'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEventChange = (e) => {
    const { name, value } = e.target;
    setNewEvent(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addLifeEvent = () => {
    if (newEvent.year && newEvent.title) {
      setFormData(prev => ({
        ...prev,
        lifeEvents: [...prev.lifeEvents, { ...newEvent }]
      }));
      setNewEvent({
        year: '',
        title: '',
        description: '',
        impact: 'medium'
      });
    }
  };

  const removeLifeEvent = (index) => {
    setFormData(prev => ({
      ...prev,
      lifeEvents: prev.lifeEvents.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await api.profile.create(formData);
      if (result.success) {
        onProfileCreated(result.profile.id);
      }
    } catch (error) {
      console.error('Profile creation error:', error);
      alert('Error creating profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-setup">
      <div className="setup-container">
        <div className="setup-header">
          <h2>Create Your Profile</h2>
          <p>The more information you provide, the better AI can understand your patterns</p>
          <div className="step-indicator">
            <span className={step >= 1 ? 'active' : ''}>1. Basic Info</span>
            <span className={step >= 2 ? 'active' : ''}>2. Life History</span>
            <span className={step >= 3 ? 'active' : ''}>3. Review</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div className="form-step">
              <h3>Tell us about yourself</h3>

              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="biography">Your Biography</label>
                <textarea
                  id="biography"
                  name="biography"
                  value={formData.biography}
                  onChange={handleInputChange}
                  placeholder="Share your life story, experiences, values, goals, and anything that defines you. The more detail, the better the AI will understand your decision-making style.

Example: I grew up in a small town, always valuing family and community. After college, I moved to the city for career opportunities. I married at 28 and had my first child at 30. I value stability but also growth. I tend to be analytical in my decisions but sometimes struggle with work-life balance..."
                  rows="10"
                  required
                />
                <small>{formData.biography.length} characters</small>
              </div>

              <button type="button" onClick={() => setStep(2)} className="btn-primary">
                Next: Life Events
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="form-step">
              <h3>Major Life Events</h3>
              <p>Add significant events that shaped who you are</p>

              <div className="events-list">
                {formData.lifeEvents.map((event, index) => (
                  <div key={index} className="event-item">
                    <div className="event-header">
                      <strong>{event.year} - {event.title}</strong>
                      <button type="button" onClick={() => removeLifeEvent(index)} className="btn-remove">
                        Remove
                      </button>
                    </div>
                    <p>{event.description}</p>
                    <span className={`impact-badge ${event.impact}`}>{event.impact} impact</span>
                  </div>
                ))}
              </div>

              <div className="add-event-form">
                <h4>Add Life Event</h4>
                <div className="event-inputs">
                  <input
                    type="number"
                    name="year"
                    value={newEvent.year}
                    onChange={handleEventChange}
                    placeholder="Year"
                    min="1900"
                    max={new Date().getFullYear()}
                  />
                  <input
                    type="text"
                    name="title"
                    value={newEvent.title}
                    onChange={handleEventChange}
                    placeholder="Event title (e.g., 'Got married', 'Changed career')"
                  />
                </div>
                <textarea
                  name="description"
                  value={newEvent.description}
                  onChange={handleEventChange}
                  placeholder="Describe the event and its impact on your life"
                  rows="3"
                />
                <div className="event-impact">
                  <label>Impact level:</label>
                  <select name="impact" value={newEvent.impact} onChange={handleEventChange}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <button type="button" onClick={addLifeEvent} className="btn-secondary">
                  Add Event
                </button>
              </div>

              <div className="step-buttons">
                <button type="button" onClick={() => setStep(1)} className="btn-secondary">
                  Back
                </button>
                <button type="button" onClick={() => setStep(3)} className="btn-primary">
                  Next: Review
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="form-step">
              <h3>Review Your Profile</h3>

              <div className="profile-review">
                <div className="review-section">
                  <h4>Name</h4>
                  <p>{formData.name}</p>
                </div>

                <div className="review-section">
                  <h4>Biography</h4>
                  <p className="biography-preview">{formData.biography}</p>
                </div>

                <div className="review-section">
                  <h4>Life Events ({formData.lifeEvents.length})</h4>
                  {formData.lifeEvents.map((event, index) => (
                    <div key={index} className="event-preview">
                      <strong>{event.year} - {event.title}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="step-buttons">
                <button type="button" onClick={() => setStep(2)} className="btn-secondary">
                  Back
                </button>
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? 'Creating Profile...' : 'Create Profile'}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default ProfileSetup;
