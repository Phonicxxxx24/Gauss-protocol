import React, { useEffect, useMemo, useState } from 'react';
import './GaussSimulation.css';

export type Phase = 'idle' | 'preparation' | 'handover' | 'shutdown' | 'complete';
type EntryType = 'transaction' | 'coordination';

interface Entry {
  id: string;
  label: string;
  entryType: EntryType;
  source: 'old' | 'new';
}

const phaseMeta: Record<Phase, { title: string; short: string; simple: string }> = {
  idle: {
    title: 'Idle',
    short: 'Normal operation',
    simple: 'System is running in the old epoch. No upgrade yet.',
  },
  preparation: {
    title: 'Preparation',
    short: 'New validators warm up',
    simple: 'New validators sync state and send Ready messages.',
  },
  handover: {
    title: 'Handover',
    short: 'Boundary is locked',
    simple: 'System picks one cut-off point. Everything after it in old epoch is ignored for execution.',
  },
  shutdown: {
    title: 'Shutdown',
    short: 'Old epoch retires',
    simple: 'Old validators send Done and safely stop.',
  },
  complete: {
    title: 'Complete',
    short: 'New epoch active',
    simple: 'Upgrade finished. Execution continues on new epoch only.',
  },
};

const oldEpochEntries: Entry[] = [
  { id: 'T1', label: 'T1', entryType: 'transaction', source: 'old' },
  { id: 'T2', label: 'T2', entryType: 'transaction', source: 'old' },
  { id: 'EC', label: 'EpochChange', entryType: 'coordination', source: 'old' },
  { id: 'R1', label: 'Ready1', entryType: 'coordination', source: 'old' },
  { id: 'R2', label: 'Ready2', entryType: 'coordination', source: 'old' },
  { id: 'R3', label: 'Ready3', entryType: 'coordination', source: 'old' },
  { id: 'T3', label: 'T3', entryType: 'transaction', source: 'old' },
  { id: 'T4', label: 'T4', entryType: 'transaction', source: 'old' },
  { id: 'T5', label: 'T5', entryType: 'transaction', source: 'old' },
  { id: 'D1', label: 'Done1', entryType: 'coordination', source: 'old' },
  { id: 'D2', label: 'Done2', entryType: 'coordination', source: 'old' },
  { id: 'D3', label: 'Done3', entryType: 'coordination', source: 'old' },
];

const newEpochEntries: Entry[] = [
  { id: 'N1', label: 'N1 (resubmitted)', entryType: 'transaction', source: 'new' },
  { id: 'N2', label: 'N2', entryType: 'transaction', source: 'new' },
  { id: 'N3', label: 'N3', entryType: 'transaction', source: 'new' },
];

function detectPhase(time: number): Phase {
  if (time < 900) return 'idle';
  if (time < 2900) return 'preparation';
  if (time < 5400) return 'handover';
  if (time < 7900) return 'shutdown';
  return 'complete';
}

const GaussSimulation: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [time, setTime] = useState(0);
  const [showSimpleGuide, setShowSimpleGuide] = useState(true);
  const totalDuration = 8200;

  const phase = detectPhase(time);
  const progress = Math.min((time / totalDuration) * 100, 100);

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      setTime((prev) => {
        const next = prev + 16 * speed;
        if (next >= totalDuration) {
          setIsRunning(false);
          return totalDuration;
        }
        return next;
      });
    }, 16);
    return () => clearInterval(timer);
  }, [isRunning, speed]);

  const oldVisible = useMemo(() => {
    const ratio = Math.min(time / 6200, 1);
    return oldEpochEntries.slice(0, Math.floor(ratio * oldEpochEntries.length));
  }, [time]);

  const newVisible = useMemo(() => {
    if (time < 3600) return [];
    const ratio = Math.min((time - 3600) / 4200, 1);
    return newEpochEntries.slice(0, Math.floor(ratio * newEpochEntries.length));
  }, [time]);

  const boundaryIndex = oldEpochEntries.findIndex((e) => e.id === 'R3');

  const gaussOuter = useMemo(() => {
    const oldPart = oldVisible.filter((entry, index) => entry.entryType === 'transaction' && index <= boundaryIndex + 1 && entry.id !== 'T4' && entry.id !== 'T5');
    return [...oldPart, ...newVisible.filter((entry) => entry.entryType === 'transaction')];
  }, [oldVisible, newVisible, boundaryIndex]);

  const naiveOuter = useMemo(() => {
    const oldPart = oldVisible.filter((entry) => entry.entryType === 'transaction');
    return [...oldPart, ...newVisible.filter((entry) => entry.entryType === 'transaction')];
  }, [oldVisible, newVisible]);

  const dropped = naiveOuter.filter((entry) => !gaussOuter.some((safe) => safe.id === entry.id));

  const activePulseCount = phase === 'idle' ? 1 : phase === 'preparation' ? 2 : phase === 'handover' ? 3 : 2;

  const reset = () => {
    setIsRunning(false);
    setTime(0);
  };

  return (
    <section className="gauss-simulation">
      <div className="sim-topbar">
        <div className="phase-pill">Phase: {phaseMeta[phase].title}</div>
        <div className="phase-note">{phaseMeta[phase].short}</div>
        <div className="time-note">{(time / 1000).toFixed(1)}s / {(totalDuration / 1000).toFixed(1)}s</div>
      </div>

      <div className="sim-grid">
        <article className="sim-card primary">
          <h3>Animated Flow Map</h3>
          <p className="helper">Old epoch keeps ordering entries while new epoch starts. Sanitizer chooses what execution can safely use.</p>

          <div className="lane-wrap">
            <div className="lane">
              <div className="lane-title">Old Epoch Inner Log</div>
              <div className="chip-row">
                {oldVisible.map((entry, idx) => (
                  <span key={entry.id} className={`chip ${entry.entryType === 'coordination' ? 'coord' : 'tx'} ${entry.id === 'T4' || entry.id === 'T5' ? 'risky' : ''}`} style={{ animationDelay: `${idx * 70}ms` }}>
                    {entry.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="lane center">
              <div className="lane-title">Sanitizer Gate</div>
              <div className="pulse-track">
                {Array.from({ length: activePulseCount }).map((_, i) => (
                  <span key={`pulse-${i}`} className="pulse" style={{ animationDelay: `${i * 480}ms` }} />
                ))}
              </div>
            </div>

            <div className="lane">
              <div className="lane-title">New Epoch Inner Log</div>
              <div className="chip-row">
                {newVisible.map((entry, idx) => (
                  <span key={entry.id} className="chip tx new" style={{ animationDelay: `${idx * 90}ms` }}>
                    {entry.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="timeline">
            <div className="timeline-fill" style={{ width: `${progress}%` }} />
          </div>
        </article>

        <article className="sim-card">
          <h3>Gauss vs Naive Execution</h3>
          <p className="helper">This makes the boundary effect very obvious.</p>

          <div className="compare-block">
            <div>
              <h4>Without Gauss (naive)</h4>
              <div className="chip-row compact">
                {naiveOuter.map((entry) => (
                  <span key={`naive-${entry.id}`} className="chip tx muted">{entry.label}</span>
                ))}
              </div>
            </div>

            <div>
              <h4>With Gauss (safe outer log)</h4>
              <div className="chip-row compact">
                {gaussOuter.map((entry) => (
                  <span key={`safe-${entry.id}`} className="chip tx">{entry.label}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="dropped-box">
            <strong>Dropped from execution:</strong>
            <span>{dropped.length ? dropped.map((entry) => entry.label).join(', ') : ' none yet'}</span>
          </div>
        </article>

        <article className="sim-card wide">
          <h3>Simple Explanation</h3>
          <p className="simple-line">{phaseMeta[phase].simple}</p>

          <div className="steps">
            <div className="step"><b>1.</b> Old epoch logs everything: transactions plus coordination messages.</div>
            <div className="step"><b>2.</b> New epoch gets ready in parallel. No downtime needed.</div>
            <div className="step"><b>3.</b> One boundary is fixed at final Ready.</div>
            <div className="step"><b>4.</b> Execution ignores old-epoch entries after that boundary.</div>
            <div className="step"><b>5.</b> Excluded user tx can be resubmitted in the new epoch.</div>
          </div>

          <button className="ghost-btn" onClick={() => setShowSimpleGuide((v) => !v)}>
            {showSimpleGuide ? 'Hide quick reference' : 'Show quick reference'}
          </button>

          {showSimpleGuide && (
            <div className="quick-ref">
              <div><span className="dot tx" /> tx = user transaction</div>
              <div><span className="dot coord" /> coord = protocol control message</div>
              <div><span className="dot risk" /> risky = appears in old log after boundary</div>
            </div>
          )}
        </article>
      </div>

      <div className="controls">
        <button className="btn primary" onClick={() => setIsRunning((v) => !v)}>{isRunning ? 'Pause' : 'Play'}</button>
        <button className="btn" onClick={reset}>Reset</button>
        <label className="speed">
          Speed
          <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
            <option value={0.5}>0.5x</option>
            <option value={1}>1x</option>
            <option value={1.5}>1.5x</option>
            <option value={2}>2x</option>
          </select>
        </label>
      </div>
    </section>
  );
};

export default GaussSimulation;