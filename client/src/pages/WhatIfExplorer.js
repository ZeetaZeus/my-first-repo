import React, { useState, useEffect } from 'react';
import api from '../services/api';
import '../styles/WhatIfExplorer.css';

function WhatIfExplorer({ userId }) {
  const [scenarios, setScenarios] = useState([]);
  const [loading, setLoading] = useState(false);
  const [exploring, setExploring] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    description: '',
    timeframe: '',
    actualChoice: '',
    actualOutcome: '',
    alternativeChoice: ''
  });
  const [currentPrediction, setCurrentPrediction] = useState(null);

  useEffect(() => {
    loadScenarios();
  }, [userId]);

  const loadScenarios = async () => {
    setLoading(true);
    try {
      const result = await api.whatIf.getScenarios(userId);
      if (result.success) {
        setScenarios(result.scenarios);
      }
    } catch (error) {
      console.error('Error loading scenarios:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const exploreWhatIf = async (e) => {
    e.preventDefault();
    setExploring(true);
    setCurrentPrediction(null);

    try {
      const pastDecision = {
        description: formData.description,
        timeframe: formData.timeframe,
        actualChoice: formData.actualChoice,
        actualOutcome: formData.actualOutcome
      };

      const result = await api.whatIf.explore(userId, {
        pastDecision,
        alternativeChoice: formData.alternativeChoice
      });

      if (result.success) {
        setCurrentPrediction(result.scenario.prediction);
        setScenarios([result.scenario, ...scenarios]);
        setShowForm(false);
        setFormData({
          description: '',
          timeframe: '',
          actualChoice: '',
          actualOutcome: '',
          alternativeChoice: ''
        });
      }
    } catch (error) {
      console.error('Error exploring scenario:', error);
      alert('Error exploring scenario. Please check your API configuration.');
    } finally {
      setExploring(false);
    }
  };

  return (
    <div className="whatif-explorer">
      <div className="explorer-header">
        <h2>What-If Scenario Explorer</h2>
        <p>Explore alternative realities based on different choices you could have made</p>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary"
        >
          {showForm ? 'Cancel' : '+ Explore New Scenario'}
        </button>
      </div>

      {showForm && (
        <div className="scenario-form-card">
          <h3>Describe a Past Decision</h3>
          <form onSubmit={exploreWhatIf}>
            <div className="form-group">
              <label htmlFor="description">What decision did you face?</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Example: Whether to have another baby when my wife asked"
                rows="3"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="timeframe">When was this decision?</label>
              <input
                type="text"
                id="timeframe"
                name="timeframe"
                value={formData.timeframe}
                onChange={handleInputChange}
                placeholder="Example: 8 years ago, in 2016"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="actualChoice">What did you actually choose?</label>
              <textarea
                id="actualChoice"
                name="actualChoice"
                value={formData.actualChoice}
                onChange={handleInputChange}
                placeholder="Example: I decided not to have another baby"
                rows="2"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="actualOutcome">What happened as a result? (Your current reality)</label>
              <textarea
                id="actualOutcome"
                name="actualOutcome"
                value={formData.actualOutcome}
                onChange={handleInputChange}
                placeholder="Example: I focused on my career, got promoted, have more financial freedom but sometimes wonder about the family dynamic that could have been"
                rows="3"
                required
              />
            </div>

            <div className="form-group highlight">
              <label htmlFor="alternativeChoice">What alternative choice do you want to explore?</label>
              <textarea
                id="alternativeChoice"
                name="alternativeChoice"
                value={formData.alternativeChoice}
                onChange={handleInputChange}
                placeholder="Example: If I had agreed to have another baby"
                rows="2"
                required
              />
            </div>

            <button type="submit" disabled={exploring} className="btn-primary">
              {exploring ? 'Exploring Alternative Reality...' : 'Explore This Scenario'}
            </button>
          </form>
        </div>
      )}

      {currentPrediction && (
        <div className="prediction-card current">
          <h3>Latest Prediction</h3>
          <div className="prediction-content">
            <pre>{currentPrediction}</pre>
          </div>
        </div>
      )}

      <div className="scenarios-list">
        <h3>Previous Scenarios</h3>
        {loading && <p>Loading scenarios...</p>}

        {!loading && scenarios.length === 0 && (
          <div className="empty-state">
            <p>No scenarios explored yet. Start by exploring your first "what if" scenario!</p>
          </div>
        )}

        {scenarios.map((scenario, index) => (
          <div key={scenario.id || index} className="scenario-card">
            <div className="scenario-header">
              <h4>{scenario.pastDecision.description}</h4>
              <span className="scenario-date">
                {new Date(scenario.createdAt).toLocaleDateString()}
              </span>
            </div>

            <div className="scenario-details">
              <div className="choice-comparison">
                <div className="actual-choice">
                  <strong>What you chose:</strong>
                  <p>{scenario.pastDecision.actualChoice}</p>
                </div>
                <div className="alternative-choice">
                  <strong>Alternative explored:</strong>
                  <p>{scenario.alternativeChoice}</p>
                </div>
              </div>

              <div className="prediction-section">
                <strong>AI Prediction:</strong>
                <div className="prediction-content">
                  <pre>{scenario.prediction}</pre>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WhatIfExplorer;
