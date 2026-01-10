import React, { useState } from 'react';
import api from '../services/api';
import '../styles/DecisionHelper.css';

function DecisionHelper({ userId }) {
  const [predicting, setPredicting] = useState(false);
  const [formData, setFormData] = useState({
    description: '',
    context: '',
    timeframe: '',
    options: ['', '']
  });
  const [prediction, setPrediction] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData(prev => ({
      ...prev,
      options: newOptions
    }));
  };

  const addOption = () => {
    setFormData(prev => ({
      ...prev,
      options: [...prev.options, '']
    }));
  };

  const removeOption = (index) => {
    if (formData.options.length > 2) {
      setFormData(prev => ({
        ...prev,
        options: prev.options.filter((_, i) => i !== index)
      }));
    }
  };

  const predictDecision = async (e) => {
    e.preventDefault();
    setPredicting(true);
    setPrediction(null);

    try {
      const result = await api.decision.predict(userId, {
        description: formData.description,
        context: formData.context,
        timeframe: formData.timeframe,
        options: formData.options.filter(opt => opt.trim() !== '')
      });

      if (result.success) {
        setPrediction(result.prediction);
      }
    } catch (error) {
      console.error('Error predicting decision:', error);
      alert('Error making prediction. Please check your API configuration.');
    } finally {
      setPredicting(false);
    }
  };

  const recordDecision = async (chosenOption) => {
    try {
      await api.decision.record(userId, {
        description: formData.description,
        context: formData.context,
        timeframe: formData.timeframe,
        options: formData.options.filter(opt => opt.trim() !== ''),
        chosenOption,
        prediction
      });
      alert('Decision recorded! This will help improve future predictions.');
    } catch (error) {
      console.error('Error recording decision:', error);
    }
  };

  return (
    <div className="decision-helper">
      <div className="helper-header">
        <h2>Future Decision Helper</h2>
        <p>Let AI help you make better decisions based on your patterns and history</p>
      </div>

      <div className="decision-form-card">
        <h3>What Decision Are You Facing?</h3>
        <form onSubmit={predictDecision}>
          <div className="form-group">
            <label htmlFor="description">Decision Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Example: Should I accept a job offer in another city?"
              rows="2"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="context">Context & Background</label>
            <textarea
              id="context"
              name="context"
              value={formData.context}
              onChange={handleInputChange}
              placeholder="Provide context: What's the situation? What factors are important? What are your concerns? What are your goals?"
              rows="4"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="timeframe">Decision Timeframe</label>
            <input
              type="text"
              id="timeframe"
              name="timeframe"
              value={formData.timeframe}
              onChange={handleInputChange}
              placeholder="Example: Need to decide within 2 weeks"
              required
            />
          </div>

          <div className="form-group">
            <label>Your Options</label>
            <div className="options-list">
              {formData.options.map((option, index) => (
                <div key={index} className="option-input">
                  <span className="option-number">{index + 1}.</span>
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    placeholder={`Option ${index + 1}`}
                    required
                  />
                  {formData.options.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removeOption(index)}
                      className="btn-remove-option"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button type="button" onClick={addOption} className="btn-add-option">
              + Add Another Option
            </button>
          </div>

          <button type="submit" disabled={predicting} className="btn-primary">
            {predicting ? 'Analyzing Options...' : 'Get AI Prediction'}
          </button>
        </form>
      </div>

      {prediction && (
        <div className="prediction-results">
          <h3>AI Analysis & Recommendation</h3>
          <div className="prediction-content">
            <pre>{prediction}</pre>
          </div>

          <div className="record-decision">
            <h4>Made your decision?</h4>
            <p>Record what you chose to help improve future predictions:</p>
            <div className="decision-options">
              {formData.options.filter(opt => opt.trim() !== '').map((option, index) => (
                <button
                  key={index}
                  onClick={() => recordDecision(option)}
                  className="btn-record-option"
                >
                  I chose: {option}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="tips-card">
        <h3>Tips for Better Predictions</h3>
        <ul>
          <li>Be specific about your situation and constraints</li>
          <li>Include relevant context from your life and values</li>
          <li>Update your profile regularly with new life events</li>
          <li>Record your actual decisions to improve accuracy</li>
          <li>The more data the AI has, the better it can understand your patterns</li>
        </ul>
      </div>
    </div>
  );
}

export default DecisionHelper;
