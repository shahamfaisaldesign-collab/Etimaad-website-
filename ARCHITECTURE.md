# Etimaad Phase 1 — Technical Architecture

## Overview

This document explains the design, component hierarchy, and extension points for building Phase 2 and beyond.

---

## Design Philosophy

### 1. **Modularity Over Monolith**
Every visual/functional system (particles, camera, rendering) is a separate, reusable component. Phase 2 will import and extend these same components — not rebuild them.

### 2. **Performance First**
- All particle rendering uses GPU (Three.js BufferGeometry + PointsMaterial)
- Camera updates happen in `useFrame` (before every render)
- No unnecessary React re-renders (components are memoized where possible)
- Resources are properly disposed (prevents memory leaks)

### 3. **Three.js Over DOM**
- 3D visuals live in the Canvas (Three.js)
- UI overlays (text, controls) live in React DOM
- They communicate via refs and state

### 4. **Cinematic Intent**
- No interaction *unless* it serves the story
- Movement is slow, deliberate, and calming
- Visual design is premium financial, not "cyberpunk"

---

## Component Hierarchy

```
EtimaadPhase1 (Main Component)
│
├── Canvas (Three.js / React Three Fiber)
│   │
│   └── Scene
│       ├── Lighting
│       │   ├── AmbientLight
│       │   └── DirectionalLights (2x)
│       │
│       ├── ParticleField (2000 particles)
│       │
│       ├── NetworkNode × 5
│       │   ├── Core icosahedron mesh
│       │   ├── Glow shell
│       │   └── Label (text)
│       │
│       ├── DataStream × 4 (connections between nodes)
│       │
│       ├── CinematicCamera (camera controller)
│       │
│       └── Fog
│
├── NarrativeText (React DOM Overlay)
│   ├── "Money moves fast." (2s fade-in)
│   └── "Trust needs to move faster." (5s fade-in)
│
└── Scroll Indicator (subtle DOM overlay)
```

---

## Key Components Deep Dive

### ParticleField

**Purpose**: Render 2000+ optimized particles that can form shapes, move, and respond to the scene.

**Key Properties**:
- `count` (default 2000) — number of particles
- `speed` (default 0.5) — movement speed multiplier (0-1)
- `scale` (default 1) — overall scale of particle space
- `particleSize` (default 0.08) — visual size of each particle

**Important Methods**:
```jsx
// Get reference to particle system
const particleRef = useRef();

// Later, you can:
particleRef.current.setTargetPositions(newArray);  // Move all particles to targets
particleRef.current.getPositions();                 // Read current positions
```

**Internal Mechanics**:
1. Particles initialized in random sphere
2. Each frame:
   - Calculate distance to target
   - Apply attraction force
   - Apply velocity damping (friction)
   - Update position
   - Clamp to bounds (prevent escape)
3. Rendered as `PointsMaterial` for GPU efficiency

**Phase 2 Extension**: 
- Can morph particles into text/shapes (set targets to new formation)
- Can make particles follow transaction paths (set targets dynamically)
- Can trigger particle bursts on events (fraud detection, etc.)

---

### NetworkNode

**Purpose**: Render abstract, elegant financial infrastructure nodes.

**Key Properties**:
```jsx
<NetworkNode
  position={[0, 0, 10]}           // 3D position
  label="PAYMENT NETWORK"         // Display name
  size={1.5}                      // Geometric scale
  color="#64b5f6"                 // RGB/hex color
  glowIntensity={1}               // Glow brightness (0-2)
/>
```

**What It Renders**:
1. **Core**: Rotating icosahedron (metallic, emissive)
2. **Glow**: Transparent shell around core
3. **Label**: Passed but positioned via parent (ready for DOM label in Phase 2)

**Why Icosahedron?**
- Represents complexity & multiple facets
- Rotates naturally (feels alive)
- Professional, not tech-cliché
- Scales well across resolutions

**Phase 2 Extension**:
- Add status indicators (green=healthy, red=risk)
- Add real-time data badges (transaction count, fraud alerts)
- Make clickable (select node for details)
- Animate on state changes

---

### CinematicCamera

**Purpose**: Smart camera that moves the viewer into the scene with subtle mouse influence.

**Key Features**:
1. **Forward Movement**: Slow, measured progression (over ~30 seconds)
2. **Mouse Parallax**: Small influence (±3 units X, ±2 units Y)
3. **Smooth Damping**: Returns to intended position if mouse stops
4. **Look Target**: Camera looks at scene center with slight mouse influence

**Code Flow**:
```jsx
useFrame((state) => {
  const t = state.clock.getElapsedTime();
  
  // Slow forward movement
  const moveForward = t * 0.15;
  
  // Base position (moves forward)
  const baseZ = 35 - moveForward * 0.5;
  
  // Mouse influence (parallax)
  const parallaxX = mouseRef.current.x * 3;
  
  // Final position
  camera.position.z = baseZ;
  camera.position.x = baseX + parallaxX;
});
```

**Phase 2 Extension**:
- Scroll-triggered targeting (focus on specific nodes/transactions)
- Zoom in/out based on story beat
- Path-based camera (follow transaction journey)
- Multi-camera shots (cut between views)

---

### DataStream

**Purpose**: Render animated particles flowing between network nodes (represents data movement).

**Current Implementation**:
- Creates 50 particles per stream
- Animates from `fromPosition` to `toPosition`
- Continuous loop (particles reset when reaching end)
- Uses `SphereGeometry` for visual distinctness

**Phase 2 Extension**:
- Track real transactions (color by status: pending, complete, failed)
- Animate speed based on payment amount
- Show transaction details on hover
- Trigger animations on fraud alerts

---

### NarrativeText

**Purpose**: Display minimal, elegant text overlays that tell the story.

**Current Timing**:
```jsx
// First text (2 seconds)
setTimeout(() => setVisibleTexts(['money']), 2000);

// Second text (5 seconds)
setTimeout(() => setVisibleTexts(['money', 'trust']), 5000);
```

**Phase 2 Extension**:
- Scroll-triggered text (appear/disappear on scroll)
- Dynamic text based on user interaction
- Multi-language support
- Speech synthesis (narration)

---

### Scene (Orchestrator)

**Purpose**: Assembles all components into a coherent experience.

**Current Job**:
1. Set up lighting
2. Render particle field
3. Position 5 network nodes
4. Create connections + data streams
5. Instantiate cinematic camera
6. Add fog for depth

**Phase 2 Job**:
- Load real data from Etimaad APIs
- Update node positions/status dynamically
- Trigger events (animations, transitions)
- Handle scroll-based scene changes

---

## Data Flow

### 1. **Rendering Loop**

```
Browser Request Frame
    ↓
React Three Fiber useFrame()
    ↓
Update particle positions
Update camera position
Update data stream animations
    ↓
Three.js renders frame
    ↓
Screen updates (60 FPS)
```

### 2. **Event Flow**

```
User Input (mouse move, scroll)
    ↓
Event listener captures input
    ↓
State updates (mouseRef, scrollProgress)
    ↓
useFrame() uses updated state
    ↓
Visual updates next frame
```

### 3. **Data Integration (Phase 2)**

```
Etimaad API
    ↓
Fetch fraud scores, transaction graph
    ↓
Update node positions + data stream targets
    ↓
Particle system responds to new targets
    ↓
Camera focuses on risk area
    ↓
NarrativeText explains findings
```

---

## Extension Points for Phase 2

### **1. Scroll-Driven Storytelling**

Currently prepared:
```jsx
const [scrollProgress, setScrollProgress] = useState(0);
// scrollProgress ranges from 0-1 as user scrolls
```

Phase 2 can use this:
```jsx
// In useFrame
if (scrollProgress > 0.3) {
  // Focus camera on fraud node
  camera.position.copy(fraudNodePosition);
}

if (scrollProgress > 0.6) {
  // Trigger particle burst (investigation)
  particleRef.current.setTargetPositions(investigationFormation);
}
```

### **2. Dynamic Data Integration**

Add API call in useEffect:
```jsx
useEffect(() => {
  const fetchData = async () => {
    const response = await fetch('/api/etimaad/transaction-graph');
    const data = await response.json();
    
    // Update node positions based on real data
    setNodePositions(data.nodeLayout);
    
    // Update data streams
    setConnections(data.connections);
  };
  
  fetchData();
}, []);
```

### **3. Interactive Nodes**

Add click handler:
```jsx
<mesh onClick={(e) => {
  e.stopPropagation();
  // Open node detail panel
  // Show fraud metrics, transaction volume, etc.
}}>
```

### **4. Real-Time Updates**

Add WebSocket listener:
```jsx
useEffect(() => {
  const ws = new WebSocket('wss://etimaad-api.com/live');
  
  ws.onmessage = (event) => {
    const { fraudAlert, nodeId } = JSON.parse(event.data);
    
    // Animate alert on node
    // Update glow intensity
    // Trigger particle burst
  };
}, []);
```

### **5. Mobile Touch Interactions**

Add gesture detection:
```jsx
useEffect(() => {
  const handleTouchMove = (event) => {
    const touch = event.touches[0];
    const x = (touch.clientX / window.innerWidth) * 2 - 1;
    const y = -(touch.clientY / window.innerHeight) * 2 + 1;
    
    // Update camera/parallax based on touch
  };
  
  window.addEventListener('touchmove', handleTouchMove);
}, []);
```

---

## Performance Optimization Strategy

### **Current Optimizations**
✅ GPU particle rendering (PointsMaterial)  
✅ Responsive DPR (capped at 1.5)  
✅ Efficient geometry reuse  
✅ Proper resource disposal  
✅ Fog for depth rendering optimization

### **Phase 2 Optimizations**
- Lazy load components (import heavy stuff on scroll)
- Implement LOD (Level of Detail) for distant particles
- Use WebWorkers for AI agent data processing
- Cache API responses (don't refetch on every update)
- Implement virtual scrolling for large transaction lists

---

## Debugging Tips

### **Enable Three.js Stats**

Add to EtimaadPhase1.jsx:
```jsx
import Stats from 'three/examples/jsm/libs/stats.module.js';

useEffect(() => {
  const stats = new Stats();
  document.body.appendChild(stats.dom);
  
  useFrame(() => stats.update());
}, []);
```

Shows FPS, memory usage, render time in real-time.

### **Visualize Normals**

Replace node material temporarily:
```jsx
<meshNormalMaterial wireframe />
```

Shows geometry structure clearly.

### **Log Particle Positions**

```jsx
console.log('Particle positions:', particleRef.current.getPositions());
```

### **Inspect Scene Graph**

In browser console:
```javascript
// After page loads
const canvas = document.querySelector('canvas');
const state = canvas.__r3f; // React Three Fiber internals
console.log(state.scene); // Full scene hierarchy
```

---

## Common Pitfalls & Solutions

### **Pitfall 1: Updating ParticleField Without Ref**
❌ Don't do this:
```jsx
setParticles([...newParticles]); // Rebuilds component = lag
```

✅ Do this:
```jsx
particleRef.current.setTargetPositions(newPositions); // Updates only data
```

### **Pitfall 2: Creating New Geometries Every Frame**
❌ Don't:
```jsx
useFrame(() => {
  const geom = new THREE.SphereGeometry(...); // SLOW
  mesh.geometry = geom;
});
```

✅ Do:
```jsx
const geomRef = useRef(new THREE.SphereGeometry(...));
useFrame(() => {
  // Reuse geometry, just update positions
  geomRef.current.attributes.position.needsUpdate = true;
});
```

### **Pitfall 3: Missing Disposal on Unmount**
❌ Don't leave these hanging:
```jsx
// Geometry and material take up VRAM
```

✅ Clean up:
```jsx
useEffect(() => {
  return () => {
    geometry.dispose();
    material.dispose();
  };
}, []);
```

---

## File Structure for Phase 2

Suggested expansion:
```
app/components/
├── EtimaadPhase1.jsx              ← Core (unchanged)
├── scenes/
│   ├── OpeningScene.jsx           ← Phase 1 (extracted)
│   ├── TransactionScene.jsx       ← Phase 2 (new)
│   └── InvestigationScene.jsx     ← Phase 3+ (new)
├── particles/
│   ├── ParticleField.jsx          ← Extracted from main
│   ├── FormationPresets.js        ← Text, shield, etc. formations
│   └── ParticleAnimations.js      ← Reusable animation routines
├── ui/
│   ├── NarrativeText.jsx          ← Extracted
│   ├── TransactionCard.jsx        ← New for Phase 2
│   └── FraudAlert.jsx             ← New for Phase 2
├── camera/
│   ├── CinematicCamera.jsx        ← Extracted
│   └── ScrollCamera.jsx           ← New for Phase 2 scroll control
├── api/
│   └── etimaadAPI.js              ← Fetch fraud data, transaction graph
└── hooks/
    ├── useThreeScene.js           ← Custom hook for scene state
    └── useEtimaadData.js          ← Custom hook for API data
```

This structure keeps Phase 1 working while adding Phase 2 without collision.

---

## Summary: What Phase 1 Gives You

✅ **Reusable Particle System** — Morphs, moves, responds to targets  
✅ **Network Visualization** — Elegant nodes + animated connections  
✅ **Cinematic Camera** — Slow, intentional movement with parallax  
✅ **Performance Foundation** — GPU-optimized, no bottlenecks  
✅ **Scroll Integration** — Ready for scroll-driven Phase 2  
✅ **Modular Architecture** — Each component can be extended independently  
✅ **Professional Aesthetic** — Institutional financial, not cliché tech  

---

**Ready to build Phase 2?** Start in `app/components/scenes/TransactionScene.jsx` and follow the same patterns. The particle system, camera, and data stream components are yours to extend. 🚀
