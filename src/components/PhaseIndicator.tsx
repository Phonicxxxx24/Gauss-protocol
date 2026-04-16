import React from 'react';
import type { Phase } from './GaussSimulation';
import './PhaseIndicator.css';

interface PhaseIndicatorProps {
  phase: Phase;
}

const PhaseIndicator: React.FC<PhaseIndicatorProps> = ({ phase }) => {
  const phaseDescriptions: Record<Phase, { title: string; description: string; color: string }> = {
    idle: {
      title: 'Idle State',
      description: 'System operating normally with current configuration',
      color: '#999',
    },
    preparation: {
      title: 'Preparation Phase',
      description: 'New validators preparing to take over, initializing consensus protocol',
      color: '#3498db',
    },
    handover: {
      title: 'Handover Phase',
      description: 'Transitioning from old to new configuration at handover boundary',
      color: '#e74c3c',
    },
    shutdown: {
      title: 'Shutdown Phase',
      description: 'Old configuration validators confirming transition and exiting',
      color: '#f39c12',
    },
    complete: {
      title: 'Reconfiguration Complete',
      description: 'New configuration is now active and running normally',
      color: '#27ae60',
    },
  };

  const current = phaseDescriptions[phase];

  return (
    <div className="phase-indicator" style={{ borderColor: current.color }}>
      <div className="phase-header" style={{ backgroundColor: current.color }}>
        <h2>{current.title}</h2>
      </div>
      <div className="phase-content">
        <p>{current.description}</p>
        <div className="phase-badge" style={{ backgroundColor: current.color }}>
          {phase.toUpperCase()}
        </div>
      </div>
    </div>
  );
};

export default PhaseIndicator;
