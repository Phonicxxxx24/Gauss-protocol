import GaussSimulation from './components/GaussSimulation';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Gauss Protocol Interactive Simulation</h1>
        <p>Learn protocol upgrades with animated flows, side-by-side comparisons, and simple language.</p>
      </header>
      <main className="app-main">
        <GaussSimulation />
      </main>
    </div>
  );
}