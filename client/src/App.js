import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import './styles/App.css';
import ProfileSetup from './pages/ProfileSetup';
import Dashboard from './pages/Dashboard';
import WhatIfExplorer from './pages/WhatIfExplorer';
import DecisionHelper from './pages/DecisionHelper';

function App() {
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const savedUserId = localStorage.getItem('userId');
    if (savedUserId) {
      setUserId(savedUserId);
    }
  }, []);

  const handleProfileCreated = (newUserId) => {
    setUserId(newUserId);
    localStorage.setItem('userId', newUserId);
  };

  const handleLogout = () => {
    setUserId(null);
    localStorage.removeItem('userId');
  };

  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <div className="header-content">
            <h1>AI Decision Helper</h1>
            <p className="tagline">Make better decisions based on your life patterns</p>
          </div>
          {userId && (
            <nav className="nav-menu">
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/decision">Make Decision</Link>
              <Link to="/whatif">What If Explorer</Link>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </nav>
          )}
        </header>

        <main className="App-main">
          <Routes>
            <Route
              path="/"
              element={
                userId ?
                  <Navigate to="/dashboard" /> :
                  <ProfileSetup onProfileCreated={handleProfileCreated} />
              }
            />
            <Route
              path="/dashboard"
              element={
                userId ?
                  <Dashboard userId={userId} /> :
                  <Navigate to="/" />
              }
            />
            <Route
              path="/decision"
              element={
                userId ?
                  <DecisionHelper userId={userId} /> :
                  <Navigate to="/" />
              }
            />
            <Route
              path="/whatif"
              element={
                userId ?
                  <WhatIfExplorer userId={userId} /> :
                  <Navigate to="/" />
              }
            />
          </Routes>
        </main>

        <footer className="App-footer">
          <p>Your personal AI decision-making assistant</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
