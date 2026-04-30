'use client';

import React from 'react';
import Link from 'next/link';
import '../globals.css';

const VOTING_OPTIONS = [
  {
    id: 'in-person',
    title: 'In-Person (EVM Voting)',
    icon: '🗳️',
    description: 'Vote at your assigned polling booth using Electronic Voting Machines (EVMs). This is the standard method for over 98% of Indian voters.',
    details: [
      'Locate your polling booth and Part Number in advance.',
      'Check the hours of operation (usually 7:00 AM to 6:00 PM).',
      'Bring your EPIC (Voter ID) or an approved alternative ID.',
      'A VVPAT slip will be printed for you to verify your vote.'
    ],
    deadline: 'As per your Constituency Schedule'
  },
  {
    id: 'postal-ballot',
    title: 'Postal Ballot',
    icon: '📬',
    description: 'A paper ballot system strictly reserved for specific categories of voters who cannot visit the polling station.',
    details: [
      'Available for Service Voters (Armed Forces, Paramilitary).',
      'Available for election duty staff and police personnel.',
      'Available for electors under preventive detention.',
      'Requires pre-registration and approval from the Returning Officer.'
    ],
    deadline: 'Pre-registration required'
  },
  {
    id: 'home-voting',
    title: 'Vote From Home',
    icon: '🏠',
    description: 'A newly introduced facility by the ECI for senior citizens and persons with disabilities to vote from their residence.',
    details: [
      'Exclusively for voters aged 85+ and Persons with Disabilities (PwD) with 40%+ impairment.',
      'Must fill out Form 12D within 5 days of election notification.',
      'A polling team, accompanied by a videographer, will visit your home.',
      'Secrecy of the ballot is strictly maintained.'
    ],
    deadline: 'Apply within 5 days of Notification'
  }
];

export default function VotingOptionsPage() {
  return (
    <main className="main-content container">
      {/* Header */}
      <div className="status-header">
        <Link href="/" className="back-link">
          ← Back to Home
        </Link>
        <h1 className="status-title">Know Your Voting Options</h1>
      </div>

      <div className="options-grid">
        {VOTING_OPTIONS.map((option, idx) => (
          <section 
            key={option.id} 
            className="option-card glass-panel animate-fade-in"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <div className="option-icon-large">{option.icon}</div>
            <h2 className="option-title">{option.title}</h2>
            <p className="option-description">{option.description}</p>
            
            <div className="option-details">
              <h3>Key Information:</h3>
              <ul>
                {option.details.map((detail, i) => (
                  <li key={i}>{detail}</li>
                ))}
              </ul>
            </div>

            <div className="option-deadline">
              <strong>Deadline:</strong> {option.deadline}
            </div>
          </section>
        ))}
      </div>

      {/* Assistant Link */}
      <section className="status-actions">
        <p className="text-secondary text-center">Still unsure which method is best for you?</p>
        <Link href="/assistant" className="btn btn-primary">
          Ask the Election Assistant
        </Link>
      </section>

      <style jsx>{`
        .options-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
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
