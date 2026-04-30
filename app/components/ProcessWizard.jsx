"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import './ProcessWizard.css';

const WIZARD_STEPS = [
  {
    id: 1,
    title: "Verify Registration",
    icon: "📋",
    content: "The first step is ensuring your name is on the electoral roll. Check your registration status on the NVSP portal or Voter Helpline App. If you've shifted residence, submit Form 8.",
    action: "Check Status"
  },
  {
    id: 2,
    title: "Know Your Options",
    icon: "📫",
    content: "Decide how you will vote. Most citizens vote in-person via EVMs. Service personnel, election duty staff, and specific seniors/PwD may opt for Postal Ballots or Home Voting.",
    action: "View Options"
  },
  {
    id: 3,
    title: "Prepare Your ID",
    icon: "🪪",
    content: "You must bring your Electors Photo Identity Card (EPIC) to the polling booth. If you don't have it, bring an ECI-approved alternative like Aadhaar, PAN, or Passport.",
    action: "ID Requirements"
  },
  {
    id: 4,
    title: "Cast Your Ballot",
    icon: "✅",
    content: "Head to your designated polling booth on Election Day. Your finger will be marked with indelible ink, and you will cast your vote securely on the EVM.",
    action: "Find Polling Booth"
  }
];

export default function ProcessWizard() {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < WIZARD_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="wizard-container glass-panel animate-fade-in" style={{ animationDelay: '0.2s' }}>
      <div className="wizard-header">
        <h2>Your Voting Journey</h2>
        <p className="text-secondary">Follow these steps to ensure your voice is heard.</p>
      </div>

      <div className="wizard-progress">
        {WIZARD_STEPS.map((step, index) => (
          <React.Fragment key={step.id}>
            <div 
              className={`progress-step ${index <= currentStep ? 'completed' : ''} ${index === currentStep ? 'active' : ''}`}
              onClick={() => setCurrentStep(index)}
            >
              <div className="step-number">{step.id}</div>
              <span className="step-title-small">{step.title}</span>
            </div>
            {index < WIZARD_STEPS.length - 1 && (
              <div className={`progress-line ${index < currentStep ? 'completed' : ''}`}></div>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="wizard-content-area">
        <div className="step-icon">{WIZARD_STEPS[currentStep].icon}</div>
        <h3 className="step-title">{WIZARD_STEPS[currentStep].title}</h3>
        <p className="step-description">{WIZARD_STEPS[currentStep].content}</p>
        
        {currentStep === 0 ? (
          <Link href="/registration-status" className="btn btn-outline step-action-btn">
            {WIZARD_STEPS[currentStep].action}
          </Link>
        ) : currentStep === 1 ? (
          <Link href="/voting-options" className="btn btn-outline step-action-btn">
            {WIZARD_STEPS[currentStep].action}
          </Link>
        ) : currentStep === 2 ? (
          <Link href="/id-requirements" className="btn btn-outline step-action-btn">
            {WIZARD_STEPS[currentStep].action}
          </Link>
        ) : (
          <Link href="/polling-booth" className="btn btn-outline step-action-btn">
            {WIZARD_STEPS[currentStep].action}
          </Link>
        )}
      </div>

      <div className="wizard-navigation">
        <button 
          className="btn btn-outline nav-btn" 
          onClick={prevStep}
          disabled={currentStep === 0}
        >
          Previous
        </button>
        <button 
          className="btn btn-primary nav-btn" 
          onClick={nextStep}
          disabled={currentStep === WIZARD_STEPS.length - 1}
        >
          Next Step
        </button>
      </div>
    </div>
  );
}
