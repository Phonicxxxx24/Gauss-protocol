import React, { useMemo } from 'react';
import type { Phase } from './GaussSimulation';
import './TransactionFlow.css';

interface Transaction {
  id: string;
  type: 'transaction' | 'coordination';
  label: string;
  phase: Phase;
  position?: number;
}

interface TransactionFlowProps {
  innerLog: Transaction[];
  outerLog: Transaction[];
  phase: Phase;
  progress: number;
}

const TransactionFlow: React.FC<TransactionFlowProps> = ({
  innerLog,
  outerLog,
  phase,
  progress,
}) => {
  const animatedItems = useMemo(() => {
    return innerLog.map((item, index) => ({
      ...item,
      position: (index / Math.max(innerLog.length, 1)) * 100,
    }));
  }, [innerLog]);

  const isExcluded = (id: string) => {
    return ['T4', 'T5'].includes(id) && (phase === 'shutdown' || phase === 'complete');
  };

  return (
    <div className="transaction-flow">
      <h3>Transaction Flow Animation</h3>
      <p className="flow-description">
        Watch how transactions flow from the inner log through the sanitizer to the outer log.
      </p>

      <div className="flow-container">
        <div className="flow-column inner-flow">
          <h4>Inner Log Input</h4>
          <div className="items-container">
            {animatedItems.map((item) => (
              <div
                key={item.id}
                className={`flow-item ${item.type} ${isExcluded(item.id) ? 'excluded' : ''}`}
                style={{
                  animation: `slideDown 0.6s ease-out forwards`,
                  animationDelay: `${item.position * 0.02}s`,
                }}
              >
                <span className="item-label">{item.label}</span>
                {item.type === 'coordination' && <span className="coordination-badge">🔧</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="flow-column sanitizer-flow">
          <h4>Log Sanitizer</h4>
          <div className="sanitizer-box">
            <p className="sanitizer-text">Filters coordination entries</p>
            <p className="sanitizer-text">Respects handover boundary</p>
            <p className="sanitizer-text">Returns executable transactions</p>
          </div>
        </div>

        <div className="flow-column outer-flow">
          <h4>Outer Log Output</h4>
          <div className="items-container">
            {outerLog.map((item, index) => (
              <div
                key={item.id}
                className="flow-item transaction"
                style={{
                  animation: `slideDown 0.6s ease-out forwards`,
                  animationDelay: `${(index / Math.max(outerLog.length, 1)) * 0.3}s`,
                }}
              >
                <span className="item-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="phase-timeline">
        <h4>Timeline</h4>
        <div className="timeline-bar">
          <div className="timeline-phase idle-phase" style={{ width: '12.5%' }}>
            <small>Idle</small>
          </div>
          <div className="timeline-phase prep-phase" style={{ width: '25%' }}>
            <small>Preparation</small>
          </div>
          <div className="timeline-phase handover-phase" style={{ width: '31.25%' }}>
            <small>Handover</small>
          </div>
          <div className="timeline-phase shutdown-phase" style={{ width: '31.25%' }}>
            <small>Shutdown</small>
          </div>
          <div className="timeline-progress" style={{ left: `${progress}%` }}></div>
        </div>
      </div>
    </div>
  );
};

export default TransactionFlow;
