'use client';

import React from 'react';
import Link from 'next/link';
import '../globals.css';

export default function PollingBoothPage() {
  return (
    <main className="main-content container">
      {/* Header */}
      <div className="status-header">
        <Link href="/" className="back-link">
          ← Back to Home
        </Link>
        <h1 className="status-title">Find Your Polling Booth</h1>
      </div>

      <div className="glass-panel text-center animate-fade-in" style={{ padding: '3rem', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>Locate Your Booth</h2>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-color)', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem auto', lineHeight: '1.6' }}>
          Finding your exact polling station (Part Number and Booth Location) is crucial before Election Day. The Election Commission of India offers multiple ways to find this information.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', textAlign: 'left' }}>
          <div className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(255, 255, 255, 0.05)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📱</div>
            <h3 style={{ color: 'var(--accent-color)', marginBottom: '1rem', fontSize: '1.3rem' }}>Voter Helpline App</h3>
            <p style={{ fontSize: '0.95rem', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
              Download the official ECI Voter Helpline App. Enter your EPIC number to instantly view your Polling Station details, Part Number, and navigate to it via map.
            </p>
          </div>
          
          <div className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(255, 255, 255, 0.05)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🌐</div>
            <h3 style={{ color: 'var(--accent-color)', marginBottom: '1rem', fontSize: '1.3rem' }}>NVSP Portal</h3>
            <p style={{ fontSize: '0.95rem', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
              Visit <strong>electoralsearch.in</strong>. Search by your EPIC number or personal details to find your electoral roll entry and your designated booth location.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(255, 255, 255, 0.05)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>💬</div>
            <h3 style={{ color: 'var(--accent-color)', marginBottom: '1rem', fontSize: '1.3rem' }}>SMS Service</h3>
            <p style={{ fontSize: '0.95rem', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
              Send an SMS containing <strong>EPIC &lt;space&gt; Your_EPIC_No</strong> to the number <strong>1950</strong>. You will immediately receive an SMS back with your Polling Station name.
            </p>
          </div>
        </div>
      </div>

      {/* Assistant Link */}
      <section className="status-actions animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <p className="text-secondary text-center" style={{ width: '100%', marginBottom: '1rem' }}>
          Need more help finding your booth or checking the electoral roll?
        </p>
        <Link href="/assistant" className="btn btn-primary">
          Ask the Election Assistant
        </Link>
      </section>
    </main>
  );
}
