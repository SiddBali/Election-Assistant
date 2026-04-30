"use client";

import React, { useState } from 'react';
import './InteractiveTimeline.css';

const TIMELINE_DATA = [
  {
    id: 1,
    date: "Oct 5, 2026",
    title: "Voter Registration Deadline",
    description: "Last day to register to vote in the upcoming general election. Ensure your details are up to date.",
    icon: "📝"
  },
  {
    id: 2,
    date: "Oct 15, 2026",
    title: "Early Voting Begins",
    description: "Skip the lines on Election Day! Polling stations open for early voting across all districts.",
    icon: "🗳️"
  },
  {
    id: 3,
    date: "Oct 28, 2026",
    title: "Mail-in Ballot Deadline",
    description: "If voting by mail, your ballot must be received by your local election office by 5:00 PM.",
    icon: "✉️"
  },
  {
    id: 4,
    date: "Nov 3, 2026",
    title: "Election Day",
    description: "Polls open from 7:00 AM to 8:00 PM. Make sure to bring a valid ID.",
    icon: "🏛️"
  }
];

export default function InteractiveTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="timeline-container glass-panel animate-fade-in">
      <h2 className="timeline-header">Election Timeline</h2>
      
      <div className="timeline-wrapper">
        <div className="timeline-line"></div>
        
        {TIMELINE_DATA.map((item, index) => {
          const isActive = index === activeIndex;
          const isPast = index < activeIndex;
          
          return (
            <div 
              key={item.id}
              className={`timeline-item ${isActive ? 'active' : ''} ${isPast ? 'past' : ''}`}
              onClick={() => setActiveIndex(index)}
            >
              <div className="timeline-marker-container">
                <div className="timeline-marker">
                  <span className="timeline-icon">{item.icon}</span>
                </div>
              </div>
              
              <div className="timeline-content">
                <div className="timeline-date">{item.date}</div>
                <h3 className="timeline-title">{item.title}</h3>
                <div className={`timeline-description ${isActive ? 'visible' : ''}`}>
                  <p>{item.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
