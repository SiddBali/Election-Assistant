'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import InteractiveTimeline from './components/InteractiveTimeline';
import ProcessWizard from './components/ProcessWizard';
import AssistantChat from './components/AssistantChat';
import Voting3DClient from './components/Voting3DClient';
import './globals.css';
import './components/Voting3D.css';

export default function HomePage() {
  const [user, setUser] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load user from localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        // Invalid JSON
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  if (!mounted) {
    return null;
  }

  // If not logged in, show the welcome screen with auth buttons
  if (!user) {
    return (
      <>
        <main className="main-content container">
          <section className="hero-section">
            <div className="hero-overlay" />
            <div className="hero-heading">
              <h1 className="hero-title gradient-text">Election Assistant</h1>
              <div className="hero-actions">
                <Link href="/login" className="btn btn-outline">
                  Login
                </Link>
                <Link href="/create-account" className="btn btn-primary">
                  Create account
                </Link>
              </div>
            </div>
          </section>
        </main>

        {/* Floating Assistant Button - Always visible */}
        <Link href="/assistant" className="floating-assistant-btn" title="Open full assistant">
          💬
        </Link>
      </>
    );
  }

  // If logged in, show the full election app
  return (
    <>
      <main className="main-content container">
        {/* Header with logout */}
        <div className="user-header">
          <div>
            <p className="text-secondary">Welcome</p>
            <h2 className="user-name">{user.name}</h2>
          </div>
          <button onClick={handleLogout} className="btn btn-outline">
            Logout
          </button>
        </div>

        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-overlay" />
          <h1 className="hero-title gradient-text">Election Assistant</h1>
        </section>

        {/* Main Content */}
        <section className="content-section">
          <InteractiveTimeline />
          <ProcessWizard />
          <AssistantChat />
        </section>
      </main>

      {/* Floating Assistant Button */}
      <Link href="/assistant" className="floating-assistant-btn" title="Open full assistant">
        💬
      </Link>
    </>
  );
}


