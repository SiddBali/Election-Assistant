'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import '../globals.css';

export default function RegistrationStatusPage() {
  const [user, setUser] = useState(null);
  const [registrationStatus, setRegistrationStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load user from localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);

        // Simulate checking registration status
        // In a real app, this would call an API
        setTimeout(() => {
          setRegistrationStatus({
            isRegistered: true,
            registrationDate: '2023-10-15',
            epicNumber: `ABC${userData.id.toString().padStart(7, '0')}`,
            pollingStation: 'Govt. Primary School, Room No. 2, Main Road',
            constituency: '154 - Shivaji Nagar Assembly Constituency',
            state: 'Maharashtra',
            lastUpdated: '2024-01-10'
          });
          setLoading(false);
        }, 1500);
      } catch (e) {
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <main className="main-content container">
        <div className="status-loading">
          <div className="loading-spinner"></div>
          <p>Checking registration status...</p>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="main-content container">
        <div className="status-error">
          <h1>Access Denied</h1>
          <p>Please login to view your registration status.</p>
          <Link href="/login" className="btn btn-primary">
            Login
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="main-content container">
      {/* Header */}
      <div className="status-header">
        <Link href="/" className="back-link">
          ← Back to Home
        </Link>
        <h1 className="status-title">Registration Status</h1>
        <span className="user-name-small">{user.name}</span>
      </div>

      {/* Status Overview */}
      <section className="status-overview glass-panel animate-fade-in">
        <div className="status-badge registered">
          <span className="status-icon">✅</span>
          <span className="status-text">REGISTERED TO VOTE</span>
        </div>

        <div className="status-summary">
          <div className="summary-item">
            <span className="summary-label">EPIC No:</span>
            <span className="summary-value">{registrationStatus?.epicNumber}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Registration Date:</span>
            <span className="summary-value">{registrationStatus?.registrationDate}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Last Updated:</span>
            <span className="summary-value">{registrationStatus?.lastUpdated}</span>
          </div>
        </div>
      </section>

      {/* Personal Information */}
      <section className="status-section glass-panel animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <h2>Personal Information</h2>
        <div className="info-grid">
          <div className="info-item">
            <label>Full Name:</label>
            <span>{user.name}</span>
          </div>
          <div className="info-item">
            <label>Email:</label>
            <span>{user.email}</span>
          </div>
          <div className="info-item">
            <label>State:</label>
            <span>{registrationStatus?.state}</span>
          </div>
          <div className="info-item">
            <label>Constituency:</label>
            <span>{registrationStatus?.constituency}</span>
          </div>
        </div>
      </section>

      {/* Voting Information */}
      <section className="status-section glass-panel animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <h2>Voting Information</h2>
        <div className="info-grid">
          <div className="info-item full-width">
            <label>Polling Booth:</label>
            <span>{registrationStatus?.pollingStation}</span>
          </div>
          <div className="info-item">
            <label>Voting Methods:</label>
            <span>In-Person (EVM)</span>
          </div>
          <div className="info-item">
            <label>Next Election Phase:</label>
            <span>Upcoming (Check ECI)</span>
          </div>
        </div>
      </section>

      {/* Actions */}
      <section className="status-actions">
        <Link href="/assistant" className="btn btn-primary">
          Ask Election Assistant
        </Link>
        <button className="btn btn-outline">
          Update Registration
        </button>
        <button className="btn btn-outline">
          Download e-EPIC
        </button>
      </section>
    </main>
  );
}