import React from 'react';
import type { Phase } from './GaussSimulation';
import './LogVisualization.css';

interface Transaction {
  id: string;
  type: 'transaction' | 'coordination';
  label: string;
  phase: Phase;
  position?: number;
}

interface LogVisualizationProps {
  innerLog: Transaction[];
  outerLog: Transaction[];
  phase: Phase;
}

const LogVisualization: React.FC<LogVisualizationProps> = ({
  innerLog,
  outerLog,
  phase,
}) => {
  const getEntryColor = (entry: Transaction) => {
    if (entry.type === 'coordination') {
      if (entry.id === 'EC') return '#9b59b6';
      if (entry.id.startsWith('R')) return '#3498db';
      if (entry.id.startsWith('D')) return '#e67e22';
    }
    // Transaction colors
    if (['T4', 'T5'].includes(entry.id) && (phase === 'shutdown' || phase === 'complete')) {
      return '#bdc3c7'; // Grayed out - excluded from outer log
    }
    return '#27ae60';
  };

  const getEntryLabel = (entry: Transaction) => {
    if (entry.type === 'coordination') {
      const labels: { [key: string]: string } = {
        EC: 'EpochChange',
        R1: 'Ready₁',
        R2: 'Ready₂',
        R3: 'Ready₃ (boundary)',
        D1: 'Done₁',
        D2: 'Done₂',
        D3: 'Done₃',
      };
      return labels[entry.id] || entry.label;
    }
    return entry.label;
  };

  return (
    <div className="log-visualization">
      <div className="log-section">
        <h3>Inner Log (All Entries)</h3>
        <p className="log-description">
          Contains all entries ordered by consensus, including transactions and
          coordination messages.
        </p>
        <div className="log-entries">
          {innerLog.length === 0 ? (
            <div className="empty-log">Waiting for entries...</div>
          ) : (
            innerLog.map((entry, idx) => (
              <div
                key={entry.id}
                className={`log-entry ${entry.type}`}
                style={{ backgroundColor: getEntryColor(entry) }}
                title={`${entry.id} - ${entry.type}`}
              >
                <div className="entry-index">{idx + 1}</div>
                <div className="entry-label">{getEntryLabel(entry)}</div>
                {entry.type === 'coordination' && (
                  <div className="entry-icon">⚙️</div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      <div className="log-section">
        <h3>Outer Log (Executable Only)</h3>
        <p className="log-description">
          Sanitized log with coordination entries filtered out. After handover, post-boundary
          transactions are excluded.
        </p>
        <div className="log-entries">
          {outerLog.length === 0 ? (
            <div className="empty-log">Waiting for transactions...</div>
          ) : (
            outerLog.map((entry, idx) => (
              <div
                key={entry.id}
                className="log-entry transaction"
                style={{ backgroundColor: getEntryColor(entry) }}
                title={`${entry.id} - Transaction`}
              >
                <div className="entry-index">{idx + 1}</div>
                <div className="entry-label">{entry.label}</div>
              </div>
            ))
          )}
        </div>
      </div>

      {(phase === 'shutdown' || phase === 'complete') && (
        <div className="exclusion-note">
          <strong>⚠️ Post-Boundary Exclusion:</strong> T₄ and T₅ appear in the inner log but are
          excluded from execution. They remain in the old epoch's inner log and must be
          resubmitted under the new configuration.
        </div>
      )}
    </div>
  );
};

export default LogVisualization;
