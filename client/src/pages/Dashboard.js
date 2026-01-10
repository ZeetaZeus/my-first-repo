import React, { useState, useEffect } from 'react';
import api from '../services/api';
import '../styles/Dashboard.css';

function Dashboard({ userId }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [showBiographyEdit, setShowBiographyEdit] = useState(false);
  const [editedBiography, setEditedBiography] = useState('');

  useEffect(() => {
    loadProfile();
  }, [userId]);

  const loadProfile = async () => {
    try {
      const result = await api.profile.get(userId);
      if (result.success) {
        setProfile(result.profile);
        setEditedBiography(result.profile.biography);
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const analyzeProfile = async () => {
    setAnalyzing(true);
    try {
      const result = await api.profile.analyze(userId);
      if (result.success) {
        setProfile(result.profile);
      }
    } catch (error) {
      console.error('Error analyzing profile:', error);
      alert('Error analyzing profile. Please check your API key configuration.');
    } finally {
      setAnalyzing(false);
    }
  };

  const updateBiography = async () => {
    try {
      const result = await api.profile.update(userId, { biography: editedBiography });
      if (result.success) {
        setProfile(result.profile);
        setShowBiographyEdit(false);
      }
    } catch (error) {
      console.error('Error updating biography:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading your profile...</div>;
  }

  if (!profile) {
    return <div className="error">Profile not found</div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Welcome back, {profile.name}!</h2>
        <p className="profile-updated">Profile updated: {new Date(profile.updatedAt).toLocaleDateString()}</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card profile-card">
          <div className="card-header">
            <h3>Your Profile</h3>
            <button onClick={() => setShowBiographyEdit(!showBiographyEdit)} className="btn-secondary">
              {showBiographyEdit ? 'Cancel' : 'Edit Biography'}
            </button>
          </div>

          {showBiographyEdit ? (
            <div className="biography-edit">
              <textarea
                value={editedBiography}
                onChange={(e) => setEditedBiography(e.target.value)}
                rows="8"
              />
              <button onClick={updateBiography} className="btn-primary">
                Save Changes
              </button>
            </div>
          ) : (
            <div className="biography-display">
              <p>{profile.biography}</p>
            </div>
          )}

          <div className="profile-stats">
            <div className="stat">
              <span className="stat-value">{profile.lifeEvents?.length || 0}</span>
              <span className="stat-label">Life Events</span>
            </div>
            <div className="stat">
              <span className="stat-value">{profile.decisionHistory?.length || 0}</span>
              <span className="stat-label">Decisions Tracked</span>
            </div>
            <div className="stat">
              <span className="stat-value">{profile.whatIfScenarios?.length || 0}</span>
              <span className="stat-label">What-If Scenarios</span>
            </div>
          </div>
        </div>

        <div className="dashboard-card analysis-card">
          <h3>AI Pattern Analysis</h3>

          {!profile.aiAnalysis ? (
            <div className="no-analysis">
              <p>No AI analysis yet. Click below to analyze your profile and discover your decision-making patterns.</p>
              <button
                onClick={analyzeProfile}
                disabled={analyzing}
                className="btn-primary"
              >
                {analyzing ? 'Analyzing...' : 'Analyze My Patterns'}
              </button>
            </div>
          ) : (
            <div className="analysis-display">
              <div className="analysis-content">
                <pre>{profile.aiAnalysis}</pre>
              </div>
              <button
                onClick={analyzeProfile}
                disabled={analyzing}
                className="btn-secondary"
              >
                {analyzing ? 'Re-analyzing...' : 'Re-analyze Profile'}
              </button>
            </div>
          )}
        </div>

        <div className="dashboard-card events-card">
          <h3>Life Timeline</h3>
          <div className="timeline">
            {profile.lifeEvents && profile.lifeEvents.length > 0 ? (
              profile.lifeEvents
                .sort((a, b) => b.year - a.year)
                .map((event, index) => (
                  <div key={index} className="timeline-event">
                    <span className="event-year">{event.year}</span>
                    <div className="event-content">
                      <h4>{event.title}</h4>
                      <p>{event.description}</p>
                      <span className={`impact-badge ${event.impact}`}>{event.impact} impact</span>
                    </div>
                  </div>
                ))
            ) : (
              <p className="no-events">No life events recorded yet.</p>
            )}
          </div>
        </div>

        <div className="dashboard-card recent-card">
          <h3>Recent Activity</h3>
          <div className="activity-list">
            {profile.whatIfScenarios && profile.whatIfScenarios.length > 0 && (
              <div className="activity-item">
                <span className="activity-icon">🤔</span>
                <div>
                  <strong>What-If Scenarios</strong>
                  <p>{profile.whatIfScenarios.length} scenarios explored</p>
                </div>
              </div>
            )}
            {profile.decisionHistory && profile.decisionHistory.length > 0 && (
              <div className="activity-item">
                <span className="activity-icon">🎯</span>
                <div>
                  <strong>Decisions Tracked</strong>
                  <p>{profile.decisionHistory.length} decisions recorded</p>
                </div>
              </div>
            )}
            {(!profile.whatIfScenarios || profile.whatIfScenarios.length === 0) &&
             (!profile.decisionHistory || profile.decisionHistory.length === 0) && (
              <p className="no-activity">No recent activity. Start by making a decision or exploring a what-if scenario!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
