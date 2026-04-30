'use client';

import React from 'react';
import Link from 'next/link';
import '../globals.css';

const ID_CATEGORIES = [
  {
    id: 'photo-id',
    title: 'Primary Voter ID (EPIC)',
    icon: '📸',
    description: 'The Election Commission of India (ECI) issues an Electors Photo Identity Card (EPIC) to all registered voters. This is the primary document to bring.',
    details: [
      'Original EPIC Card',
      'Digital EPIC (e-EPIC) if allowed by polling officials'
    ],
    note: 'If you have lost your EPIC, you can still vote using alternative IDs if your name is on the electoral roll.'
  },
  {
    id: 'non-photo',
    title: 'Alternative Approved IDs',
    icon: '📄',
    description: 'If you do not have your EPIC card, the ECI allows you to use 11 other approved alternative photo identity documents.',
    details: [
      'Aadhaar Card',
      'PAN Card',
      'Driving License',
      'Indian Passport',
      'MNREGA Job Card',
      'Passbooks with photograph issued by Bank/Post Office'
    ],
    note: 'The document must be original. Photocopies or digital copies (unless via DigiLocker where permitted) are generally not accepted.'
  },
  {
    id: 'no-id',
    title: 'Missing from Voter List?',
    icon: '⚠️',
    description: 'Even if you have an EPIC or an Aadhaar card, you CANNOT vote if your name is not on the current electoral roll for that polling booth.',
    details: [
      'Check your name on electoralsearch.in before Election Day.',
      'Bring the voter slip distributed by the BLO to help locate your serial number.',
      'The voter slip alone is not a valid ID.'
    ],
    note: "Always verify your name on the latest voter list before heading to the polling station."
  }
];

export default function IDRequirementsPage() {
  return (
    <main className="main-content container">
      {/* Header */}
      <div className="status-header">
        <Link href="/" className="back-link">
          ← Back to Home
        </Link>
        <h1 className="status-title">Voter ID Requirements</h1>
      </div>

      <div className="warning-banner glass-panel">
        <span className="warning-icon">⚠️</span>
        <div className="warning-text">
          <strong>Important:</strong> Voter ID laws change frequently and vary heavily by state. 
          The information below is a general guide. Please verify your specific state's requirements 
          before Election Day.
        </div>
      </div>

      <div className="options-grid">
        {ID_CATEGORIES.map((category, idx) => (
          <section 
            key={category.id} 
            className="option-card glass-panel animate-fade-in"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <div className="option-icon-large">{category.icon}</div>
            <h2 className="option-title">{category.title}</h2>
            <p className="option-description">{category.description}</p>
            
            <div className="option-details">
              <h3>Commonly Accepted Forms:</h3>
              <ul>
                {category.details.map((detail, i) => (
                  <li key={i}>{detail}</li>
                ))}
              </ul>
            </div>

            <div className="option-deadline">
              <strong>Note:</strong> {category.note}
            </div>
          </section>
        ))}
      </div>

      {/* Assistant Link */}
      <section className="status-actions">
        <p className="text-secondary text-center">Want to know the exact requirements for your state?</p>
        <Link href="/assistant" className="btn btn-primary">
          Ask the Election Assistant
        </Link>
      </section>

      <style jsx>{`
        .warning-banner {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.5rem 2rem;
          margin-bottom: 2rem;
          border-left: 4px solid var(--warning);
          background: rgba(245, 158, 11, 0.1);
        }

        .warning-icon {
          font-size: 2rem;
        }

        .warning-text {
          font-size: 1.05rem;
          color: var(--text-primary);
          line-height: 1.5;
        }

        .warning-text strong {
          color: var(--warning);
        }

        .options-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .option-card {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .option-icon-large {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .option-title {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: var(--primary-color);
        }

        .option-description {
          font-size: 1rem;
          line-height: 1.6;
          margin-bottom: 1.5rem;
          color: var(--text-color);
        }

        .option-details {
          flex-grow: 1;
          margin-bottom: 1.5rem;
        }

        .option-details h3 {
          font-size: 1.1rem;
          margin-bottom: 0.8rem;
        }

        .option-details ul {
          padding-left: 1.2rem;
        }

        .option-details li {
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
          color: var(--text-secondary);
        }

        .option-deadline {
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 0.9rem;
          color: var(--accent-color);
        }

        .text-center {
          text-align: center;
          width: 100%;
          margin-bottom: 1rem;
        }
      `}</style>
    </main>
  );
}
