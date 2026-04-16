# 🚀 Gauss Protocol Interactive Simulation

An interactive, animated web application for visualizing the Gauss protocol - a revolutionary reconfiguration mechanism for distributed state machine replication systems based on the [official Rialo research](https://www.rialo.io/posts/rethinking-protocol-upgrades-with-gauss).

## 🎯 Overview

Gauss enables safe, seamless reconfiguration of blockchain and distributed systems by:
- **Separating ordering from execution** using Inner and Outer logs
- **Decoupling reconfiguration** from consensus protocols
- **Supporting minimal-downtime upgrades** to validator sets and consensus implementations

## 🔍 What You'll Learn Through This Simulation

### Four Phases of Reconfiguration:

1. **Idle Phase** ⚪
   - System operating normally with current configuration
   - Both client transactions and coordination messages mixed in one log

2. **Preparation Phase** 🔵
   - New validators initialize consensus protocol
   - Synchronize execution state with current system
   - Submit "Ready" messages when prepared
   - Old configuration continues ordering entries

3. **Handover Phase** 🔴
   - Determine exact handover boundary (position of final Ready message)
   - Old validators create handover certificate
   - New configuration begins using its inner log
   - Old configuration may continue appending entries after boundary
   - **Critical Insight**: T₄ and T₅ appear in inner log but excluded from execution!

4. **Shutdown Phase** 🟠
   - Old validators monitor new configuration for Done messages
   - When quorum of Done messages observed, old configuration exits
   - New validators can recover using handover certificate
   - Quorum intersection ensures no conflicting configurations

## 📊 Interactive Features

### Real-Time Animations
- 🎬 Watch transactions flow through the sanitizer
- 📥 See which entries appear in the inner log
- 📤 Watch the sanitizer filter to create the outer log
- ⛔ Observe excluded post-boundary transactions

### Dual Log Visualization
- **Inner Log**: All consensus-ordered entries (transactions + coordination messages)
  - EpochChange, Ready₁, Ready₂, Ready₃ (coordination)
  - T₁, T₂, T₃, T₄, T₅ (transactions)
  - Done₁, Done₂, Done₃ (coordination)

- **Outer Log**: Only executable transactions (coordination filtered out)
  - T₁, T₂, T₃ (before boundary)
  - T₄, T₅ excluded after boundary!

### Phase Indicator
- 🎨 Color-coded phase indicator (Blue → Red → Orange → Green)
- 📝 Phase-specific descriptions and status

### Playback Controls
- ▶️ Play/Pause simulation
- ⟲ Reset to beginning
- ⚡ Variable speed (0.5x, 1x, 1.5x, 2x)
- 📊 Progress bar with time display
- 📖 Learn More button for detailed explanations

### Learning Modal
- **Overview**: High-level explanation of Gauss and the "lie"
- **Three Phases**: Detailed breakdown with mechanisms
- **Logs Explained**: Inner vs. outer log mechanics and post-boundary handling
- **Advantages**: Why Gauss matters for production blockchain systems

## 🚀 Getting Started

### Installation

```bash
# Clone or navigate to project
cd c:\Rialo\gauss_simulation

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Using the Simulation

1. **Click "▶ Play"** to start the reconfiguration animation
2. **Watch the left panel** - Phase indicator shows which phase you're in
3. **Watch the transaction flow** - See entries being processed through the sanitizer
4. **Watch the right panel** - Compare inner vs. outer log growth
5. **Click "📖 Learn More"** - Access detailed explanation modal
6. **Adjust speed** using the speed selector (0.5x to 2x)
7. **Click "⟲ Reset"** to start the simulation over

## 🧠 Key Concepts Illustrated

### The Gauss "Lie"

The core innovation: **not every entry ordered by consensus is executed**.

```
Timeline of Inner Log:
T₁ → T₂ → EpochChange → Ready₁ → Ready₂ → Ready₃ [BOUNDARY] → T₃ → T₄ → T₅

Timeline of Outer Log (after sanitization):
T₁ → T₂ → T₃

Notice: T₄ and T₅ vanish! ⛔
```

**Why?** After the handover boundary, the log sanitizer respects epoch boundaries:
- For old epoch (i): Include transactions up to boundary h
- For new epoch (i+1): Include only transactions from new inner log
- Post-boundary entries from old epoch are excluded

**Result**: Validators derive identical outer logs despite potentially different event timings!

### Post-Boundary Transaction Handling

This simulation specifically highlights:
- T₄ and T₅ are ordered by consensus (they exist in the inner log)
- They appear after the handover boundary (Ready₃)
- Because they come after the boundary, the log sanitizer excludes them
- They are marked as grayed-out/excluded in the visualization
- For execution, they must be **resubmitted under the new configuration**

This prevents validators from diverging in state while enabling:
- ✅ Simultaneous operation of old and new configurations
- ✅ Fast transitions without global pause
- ✅ Safety guarantees via quorum intersection

## 🎨 Color Legend

| Color | Meaning | Count |
|-------|---------|-------|
| 🟢 Green | Transactions (executed) | T₁-T₃ |
| 🔵 Blue | Ready coordination messages | Ready₁-₃ |
| 🟣 Purple | EpochChange message | EpochChange |
| 🟠 Orange | Done coordination messages | Done₁-₃ |
| ⚫ Gray | Excluded post-boundary transactions | T₄, T₅ |

## 📈 Simulation Timeline

- **0-1000ms**: Idle phase (normal operation)
- **1000-3000ms**: Preparation phase (new validators preparing)
- **3000-5500ms**: Handover phase (state transition at boundary)
- **5500-8000ms**: Shutdown phase (old validators exiting)
- **8000ms+**: Complete (new configuration running)

All timings adjust with speed controls.

## 🔗 Resources

- **Full Rialo Article**: [Rethinking Protocol Upgrades with Gauss](https://www.rialo.io/posts/rethinking-protocol-upgrades-with-gauss)
- **Original Paper**: [ArXiv - "It's Not a Lie if You Don't Get Caught"](https://arxiv.org/abs/2602.09441)
- **Rialo Protocol**: [https://www.rialo.io](https://www.rialo.io)

## 🛠️ Technical Stack

- **React 18** - UI framework with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **CSS3** - Animations and responsive design
- **Responsive** - Works on desktop, tablet, and mobile

## 📦 Production Build

```bash
npm run build
```

Creates optimized production build in `dist/` directory, ready to deploy.

## 🤝 About This Project

This interactive simulation was created to visualize the concepts from the official Rialo research on Gauss protocol upgrades. It brings to life:

- The separation of inner and outer logs
- The three phases of reconfiguration
- The "lie" - how consensus-ordered entries can be excluded from execution
- Post-boundary transaction handling
- Safety guarantees through quorum intersection

Perfect for:
- 🎓 Learning distributed systems
- 👥 Team onboarding on Gauss concepts
- 🔬 Protocol research and education
- 💼 Technical presentations

## ✨ Features

- ✅ Real-time animated transaction flow
- ✅ Interactive phase transitions
- ✅ Adjustable playback speed
- ✅ Detailed learning modal
- ✅ Color-coded log visualization
- ✅ Responsive design
- ✅ No external dependencies beyond React + Vite

---

**Version**: 1.0.0  
**Created**: April 2026  
**Based on**: [Rialo Gauss Protocol Research](https://www.rialo.io/posts/rethinking-protocol-upgrades-with-gauss)  
**License**: MIT
# 🚀 Gauss Protocol Interactive Simulation

An interactive, animated web application for visualizing the Gauss protocol - a revolutionary reconfiguration mechanism for distributed state machine replication systems.

## 🎯 Overview

Gauss enables safe, seamless reconfiguration of blockchain and distributed systems by:
- Separating ordering from execution using **Inner** and **Outer** logs
- Decoupling reconfiguration from consensus protocols
- Supporting minimal-downtime upgrades to validator sets and consensus implementations

## 🔍 What You'll Learn

This simulation demonstrates the three phases of Gauss reconfiguration:

1. **Preparation Phase** 🔵
   - New validators initialize and synchronize
   - Submit "Ready" messages when prepared

2. **Handover Phase** 🔴
   - System transitions to new configuration at handover boundary
   - Old and new configurations run in parallel
   - Post-boundary transactions from old config are excluded

3. **Shutdown Phase** 🟠
   - Old validators confirm transition
   - New configuration takes over operation

## 📊 Interactive Features

### Real-Time Animations
- Watch transactions flow through the system
- See inner log entries vs. executable outer log entries
- Observe which transactions are excluded (T₄, T₅ post-boundary)

### Dual Log Visualization
- **Inner Log**: Shows all consensus-ordered entries
- **Outer Log**: Shows only executable transactions

### Playback Controls
- ▶️ Play/Pause simulation
- ⟲ Reset to beginning
- ⚡ Variable speed (0.5x, 1x, 1.5x, 2x)
- 📊 Progress bar

## 🎮 Quick Start
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
