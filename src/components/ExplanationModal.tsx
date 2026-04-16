import React, { useState } from 'react';
import './ExplanationModal.css';

interface ExplanationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ExplanationModal: React.FC<ExplanationModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'phases' | 'logs' | 'advantages'>(
    'overview'
  );

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <h2>Gauss Protocol Explained</h2>

        <div className="tab-navigation">
          <button
            className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button
            className={`tab-btn ${activeTab === 'phases' ? 'active' : ''}`}
            onClick={() => setActiveTab('phases')}
          >
            Three Phases
          </button>
          <button
            className={`tab-btn ${activeTab === 'logs' ? 'active' : ''}`}
            onClick={() => setActiveTab('logs')}
          >
            Logs Explained
          </button>
          <button
            className={`tab-btn ${activeTab === 'advantages' ? 'active' : ''}`}
            onClick={() => setActiveTab('advantages')}
          >
            Advantages
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'overview' && (
            <div className="explanation-section">
              <h3>What is Gauss?</h3>
              <p>
                Gauss is a new reconfiguration mechanism for coordinating upgrades in distributed
                systems based on State Machine Replication (SMR). It decouples reconfiguration from
                the underlying consensus protocol and separates ordering from execution by
                introducing two logs.
              </p>
              <h4>Key Innovation: The "Lie"</h4>
              <p>
                Not every entry ordered by consensus is exposed to execution. The Gauss protocol
                allows entries in the inner log to be excluded from execution through a log
                sanitization function. This enables seamless reconfiguration without interrupting
                consensus or execution.
              </p>
              <p>
                <strong>Traditional SMR Problem:</strong> Consensus log and execution log are the
                same, mixing client transactions with coordination messages, making upgrades complex.
              </p>
              <p>
                <strong>Gauss Solution:</strong> Separate inner log (all entries) from outer log
                (executable transactions only).
              </p>
            </div>
          )}

          {activeTab === 'phases' && (
            <div className="explanation-section">
              <h3>Three Phases of Reconfiguration</h3>

              <div className="phase-explanation">
                <h4>1. 🔵 Preparation Phase</h4>
                <p>
                  When an <code>EpochChange</code> entry is committed by consensus, validators in
                  the new configuration begin preparing:
                </p>
                <ul>
                  <li>Initialize the new consensus protocol</li>
                  <li>Synchronize execution state with current system</li>
                  <li>Catch up with the outer execution log</li>
                  <li>Submit <code>Ready</code> messages when prepared</li>
                </ul>
                <p>
                  Meanwhile, the old configuration continues operating and ordering entries in its
                  inner log.
                </p>
              </div>

              <div className="phase-explanation">
                <h4>2. 🔴 Handover Phase</h4>
                <p>
                  Once all validators in the new configuration are ready, the handover occurs:
                </p>
                <ul>
                  <li>Determine the handover boundary (h) — position of final Ready message</li>
                  <li>
                    Old configuration constructs a handover certificate including boundary
                    information
                  </li>
                  <li>Validators sign and submit <code>Done</code> messages to new consensus</li>
                  <li>New configuration begins using its inner log immediately</li>
                  <li>Old config may continue ordering entries after boundary</li>
                </ul>
              </div>

              <div className="phase-explanation">
                <h4>3. 🟠 Shutdown Phase</h4>
                <p>
                  Old validators safely retire from the system:
                </p>
                <ul>
                  <li>Old validators monitor new configuration for Done messages</li>
                  <li>When quorum of Done messages observed, old config can exit</li>
                  <li>New validators can recover using handover certificate</li>
                  <li>Quorum intersection property ensures safety</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'logs' && (
            <div className="explanation-section">
              <h3>Inner and Outer Logs</h3>

              <div className="log-explanation">
                <h4>📥 Inner Log</h4>
                <p>
                  <strong>Contains:</strong> All entries ordered by consensus, including both:
                </p>
                <ul>
                  <li>Client transactions (T₁, T₂, T₃, T₄, T₅)</li>
                  <li>
                    Coordination messages (EpochChange, Ready₁, Ready₂, Ready₃, Done₁, Done₂,
                    Done₃)
                  </li>
                </ul>
                <p>
                  The inner log serves as the consensus layer's coordination timeline. It grows
                  continuously during normal operation and during reconfiguration.
                </p>
              </div>

              <div className="log-explanation">
                <h4>📤 Outer Log</h4>
                <p>
                  <strong>Contains:</strong> Only client transactions, derived by applying a
                  deterministic log sanitization function to the inner log:
                </p>
                <ul>
                  <li>Filters out coordination messages</li>
                  <li>Respects the handover boundary</li>
                  <li>Excludes post-boundary entries from old configuration</li>
                </ul>
                <p>
                  The execution layer only sees the outer log, ensuring modularity between
                  consensus and execution.
                </p>
              </div>

              <div className="log-explanation">
                <h4>⚠️ The Critical Case: Post-Boundary Transactions</h4>
                <p>
                  The handover boundary (h) marks where the new configuration takes over. In this
                  simulation:
                </p>
                <ul>
                  <li><code>T₄</code> and <code>T₅</code> appear after the boundary in old log</li>
                  <li>They exist in consensus ordering but are excluded from execution</li>
                  <li>This prevents state divergence across validators</li>
                  <li>Transactions must be resubmitted under new configuration</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'advantages' && (
            <div className="explanation-section">
              <h3>Why Gauss Matters</h3>

              <div className="advantage-item">
                <h4>✅ Minimal Downtime</h4>
                <p>
                  Reconfigurations happen with minimal or no downtime. New validators prepare in
                  parallel while old configuration continues ordering transactions.
                </p>
              </div>

              <div className="advantage-item">
                <h4>✅ Modular Components</h4>
                <p>
                  Consensus and execution are decoupled. Both can evolve independently without
                  affecting each other, as long as outer log format remains consistent.
                </p>
              </div>

              <div className="advantage-item">
                <h4>✅ Safety Preserved</h4>
                <p>
                  Quorum intersection property inherent in design ensures conflicting
                  configurations cannot both be finalized. System always converges to single state.
                </p>
              </div>

              <div className="advantage-item">
                <h4>✅ Protocol Flexibility</h4>
                <p>
                  Can update validator membership, quorum rules, failure thresholds, or swap
                  consensus algorithms without rewriting execution logic.
                </p>
              </div>

              <div className="advantage-item">
                <h4>✅ Production Ready</h4>
                <p>
                  Replaces ad hoc upgrade processes with structured, in-protocol reconfiguration.
                  Essential for long-lived blockchain systems that must evolve over time.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <a
            href="https://www.rialo.io/posts/rethinking-protocol-upgrades-with-gauss"
            target="_blank"
            rel="noopener noreferrer"
            className="read-more-link"
          >
            📖 Read Full Article on Rialo
          </a>
        </div>
      </div>
    </div>
  );
};

export default ExplanationModal;
