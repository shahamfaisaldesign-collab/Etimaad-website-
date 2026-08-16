# Etimaad Phase 1 — Developer Cheat Sheet

Quick answers to common development tasks.

---

## 🎨 Visual Customization

### Change Particle Color
**File**: `app/components/EtimaadPhase1.jsx` → Line ~120

```jsx
// BEFORE
<pointsMaterial color="#64b5f6" />

// AFTER (change hex code)
<pointsMaterial color="#ff6b6b" />  // Red particles
```

### Change Network Node Color
**File**: `app/components/EtimaadPhase1.jsx` → Scene component, line ~180

```jsx
<NetworkNode color="#ff6b6b" />  // All nodes
```

### Change Background Color
**File**: `app/components/EtimaadPhase1.jsx` → Canvas, line ~460

```jsx
<color attach="background" args={['#1a1a2e']} />
```

### Adjust Glow Intensity
**File**: `app/components/EtimaadPhase1.jsx` → NetworkNode, line ~180

```jsx
<pointsMaterial emissiveIntensity={0.8} />  // Increase glow
```

### Hide/Show Scroll Indicator
**File**: `app/components/EtimaadPhase1.jsx` → bottom, line ~470

```jsx
{/* Comment out to hide */}
<div className="fixed bottom-10 ...">
  Scroll to continue →
</div>
```

---

## 🎬 Animation Customization

### Change Text Timing
**File**: `app/components/EtimaadPhase1.jsx` → NarrativeText, line ~400

```jsx
// Current: 2 seconds
setTimeout(() => setVisibleTexts(['money']), 2000);

// Change to 1 second
setTimeout(() => setVisibleTexts(['money']), 1000);

// Current: 5 seconds
setTimeout(() => setVisibleTexts(['money', 'trust']), 5000);

// Change to 4 seconds
setTimeout(() => setVisibleTexts(['money', 'trust']), 4000);
```

### Change Camera Speed
**File**: `app/components/EtimaadPhase1.jsx` → CinematicCamera, line ~300

```jsx
// Current: very slow (0.15)
const moveForward = t * 0.15;

// Faster
const moveForward = t * 0.25;

// Even slower (more cinematic)
const moveForward = t * 0.08;
```

### Change Mouse Parallax Strength
**File**: `app/components/EtimaadPhase1.jsx` → CinematicCamera, line ~310

```jsx
// Current: subtle
const parallaxX = mouseRef.current.x * 3;    // X direction
const parallaxY = mouseRef.current.y * 2;    // Y direction

// More dramatic
const parallaxX = mouseRef.current.x * 8;
const parallaxY = mouseRef.current.y * 6;

// Less responsive
const parallaxX = mouseRef.current.x * 1;
```

### Adjust Particle Count
**File**: `app/components/EtimaadPhase1.jsx` → Scene, line ~430

```jsx
// Current: 2000 particles
<ParticleField ref={particleRef} count={2000} />

// Fewer (faster on mobile)
<ParticleField ref={particleRef} count={1000} />

// More (more detailed)
<ParticleField ref={particleRef} count={4000} />
```

### Adjust Particle Speed
**File**: `app/components/EtimaadPhase1.jsx` → Scene, line ~430

```jsx
// Current: 0.8 (fairly responsive)
<ParticleField speed={0.8} />

// Slower (more floaty)
<ParticleField speed={0.3} />

// Faster (more energetic)
<ParticleField speed={1.5} />
```

---

## 🏗️ Scene Modification

### Add a New Network Node
**File**: `app/components/EtimaadPhase1.jsx` → Scene, line ~350

```jsx
const [nodePositions, setNodePositions] = useState({
  bank_a: [-15, 5, 0],
  bank_b: [15, 5, 0],
  fintech: [-10, -10, 5],
  payment_network: [0, 0, 10],
  merchant: [10, -10, 5],
  // ADD THIS
  security_hub: [0, 15, 8],
});
```

Then render it:
```jsx
{Object.entries(nodePositions).map(([key, pos]) => (
  // ... existing code
))}
```

### Add Connection Between Nodes
**File**: `app/components/EtimaadPhase1.jsx` → Scene, line ~380

```jsx
const connections = [
  ['bank_a', 'payment_network'],
  ['bank_b', 'payment_network'],
  ['fintech', 'payment_network'],
  ['payment_network', 'merchant'],
  // ADD THIS
  ['security_hub', 'payment_network'],
];
```

### Change Node Appearance
**File**: `app/components/EtimaadPhase1.jsx` → NetworkNode call, line ~380

```jsx
// Current
<NetworkNode position={pos} label="..." size={1.5} color="#64b5f6" />

// Customized
<NetworkNode 
  position={pos} 
  label="SECURITY HUB" 
  size={2.0}           // Larger
  color="#ff6b6b"      // Red instead of blue
  glowIntensity={2.0}  // Brighter glow
/>
```

### Remove a Node
1. Find it in `nodePositions` object
2. Delete that line
3. Find it in `connections` array
4. Delete any connections mentioning it

Example:
```jsx
// BEFORE
const [nodePositions, setNodePositions] = useState({
  bank_a: [...],
  merchant: [...],     // Remove this node
});

// AFTER
const [nodePositions, setNodePositions] = useState({
  bank_a: [...],
});

// Also remove connections
const connections = [
  // Remove: ['payment_network', 'merchant'],
];
```

---

## 📱 Performance Tuning

### Reduce Quality for Mobile
**File**: `app/components/EtimaadPhase1.jsx` → Canvas, line ~460

```jsx
// Current
dpr={Math.min(window.devicePixelRatio, 1.5)}

// Lower quality on mobile
dpr={window.innerWidth < 768 ? 1 : Math.min(window.devicePixelRatio, 1.5)}
```

### Reduce Particle Count on Mobile
**File**: `app/components/EtimaadPhase1.jsx` → Scene, line ~430

```jsx
const count = window.innerWidth < 768 ? 1000 : 2000;
<ParticleField count={count} />
```

### Lower Particle Size on Slow Devices
**File**: `app/components/EtimaadPhase1.jsx` → ParticleField, line ~120

```jsx
// Current: 0.08
<pointsMaterial size={particleSize} />

// Smaller particles = fewer GPU pixels
// In ParticleField props: particleSize={0.05}
```

### Disable Fog for Faster Rendering
**File**: `app/components/EtimaadPhase1.jsx` → Scene, line ~470

```jsx
{/* Comment out or remove */}
{/* <fog attach="fog" args={['#000a14', 50, 150]} /> */}
```

---

## 🔗 API Integration (Phase 2)

### Fetch Transaction Data
**Add this to Scene component**:

```jsx
useEffect(() => {
  const fetchTransactions = async () => {
    const response = await fetch('/api/etimaad/transactions');
    const data = await response.json();
    
    // Update node positions based on data
    setNodePositions(data.nodeLayout);
    setConnections(data.connections);
  };
  
  fetchTransactions();
}, []);
```

### Listen to Real-Time Updates
**Add this to Scene component**:

```jsx
useEffect(() => {
  const ws = new WebSocket('wss://etimaad-api.com/live');
  
  ws.onmessage = (event) => {
    const { fraudAlert, nodeId } = JSON.parse(event.data);
    console.log(`Fraud alert on ${nodeId}:`, fraudAlert);
    // Trigger animation, update node, etc.
  };
  
  return () => ws.close();
}, []);
```

---

## 🎯 Scroll Integration (Phase 2)

### Detect Scroll Progress
**Already implemented** in main component:

```jsx
const [scrollProgress, setScrollProgress] = useState(0);

useEffect(() => {
  const handleScroll = () => {
    const scrolled = window.scrollY;
    setScrollProgress(Math.min(scrolled / 1000, 1)); // 0-1
  };
  
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

### Use Scroll Progress in Camera
**In CinematicCamera**:

```jsx
useFrame((state) => {
  // Existing movement code...
  
  // ALSO: React to scroll
  if (scrollProgress > 0.3) {
    camera.fov = 50 + scrollProgress * 20;  // Zoom out on scroll
    camera.updateProjectionMatrix();
  }
});
```

---

## 🎨 Text & Typography

### Change Headline Text
**File**: `app/components/EtimaadPhase1.jsx` → NarrativeText, line ~410

```jsx
// BEFORE
<h1>Money moves fast.</h1>

// AFTER
<h1>Speed meets Security.</h1>
```

### Change Subheadline Text
**File**: `app/components/EtimaadPhase1.jsx` → NarrativeText, line ~425

```jsx
// BEFORE
<h2>Trust needs to move faster.</h2>

// AFTER
<h2>Etimaad makes it possible.</h2>
```

### Adjust Text Size
**File**: `app/components/EtimaadPhase1.jsx` → NarrativeText, line ~410

```jsx
// Current: text-5xl (mobile), text-7xl (desktop)
<h1 className="text-5xl md:text-7xl ...">

// Smaller
<h1 className="text-4xl md:text-6xl ...">

// Larger
<h1 className="text-6xl md:text-8xl ...">
```

### Change Text Color
**File**: `app/components/EtimaadPhase1.jsx` → NarrativeText

```jsx
// First text: change from white to blue
<h1 className="... text-white">
// to
<h1 className="... text-blue-300">

// Second text: change from blue-300 to red
<h2 className="... text-blue-300">
// to
<h2 className="... text-red-400">
```

---

## ⚙️ Troubleshooting Quick Fixes

### Particles not visible?
```jsx
// Check opacity in ParticleField
<pointsMaterial opacity={0.7} />  // Should be > 0

// Check camera position
<Canvas camera={{ position: [8, 10, 35] }} />  // Ensure not at 0,0,0
```

### Text not appearing?
```jsx
// Check that timeouts are firing
setTimeout(() => {
  console.log('Showing text');  // Add debug log
  setVisibleTexts(['money']);
}, 2000);
```

### Low FPS / Laggy?
```jsx
// Reduce particle count
<ParticleField count={500} />

// Reduce DPR
dpr={1}

// Disable fog
{/* <fog attach="fog" args={...} /> */}
```

### Text is too small/big?
```jsx
// Adjust Tailwind classes
className="text-5xl md:text-7xl"  // Adjust these numbers
```

### Mouse parallax too strong?
```jsx
// Reduce multiplier
const parallaxX = mouseRef.current.x * 1;  // Was 3
const parallaxY = mouseRef.current.y * 0.5;  // Was 2
```

---

## 📊 Common Values Reference

### Color Palette
```
Navy Background:    #000a14
Dark Navy:          #0a0f1e
Etimaad Blue:       #2563eb (or #64b5f6 lighter)
Cyan Accent:        #4db8ff
White:              #ffffff
```

### Position Ranges
```
X axis (left-right):    -20 to +20
Y axis (up-down):       -20 to +20
Z axis (depth):         -50 to +50
```

### Size Scales
```
Particle size:      0.08
Node size:          1.5
Glow intensity:     0.2-2.0
Particle count:     1000-4000 (balanced)
```

### Animation Timings
```
Text fade-in:       500ms (opacity transition)
Text appear #1:     2000ms (2 seconds)
Text appear #2:     5000ms (5 seconds)
Camera movement:    t * 0.15 (full scene in ~30s)
```

---

## 🚀 Deploy Checklist

Before deploying to production:

- [ ] `npm run build` completes without errors
- [ ] No console warnings/errors in dev
- [ ] Test on mobile (Chrome DevTools mobile view)
- [ ] Test on slow connection (DevTools throttling)
- [ ] All text appears correctly (try different browsers)
- [ ] Performance is acceptable (60 FPS desktop, 30+ FPS mobile)
- [ ] All colors are correct
- [ ] Links/CTAs work (if added)

---

**Need more help?** Check:
- `README.md` — Full overview
- `SETUP_GUIDE.md` — Step-by-step setup
- `ARCHITECTURE.md` — Deep technical dives
- Inline comments in `EtimaadPhase1.jsx` — Code documentation
