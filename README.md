# Etimaad — Phase 1: Cinematic 3D Opening Scene

An immersive, interactive web experience for Etimaad's open banking security platform. This is NOT a traditional SaaS landing page — it's a cinematic introduction to financial trust and connectivity.

## Vision

The visitor enters a dark financial environment where particles emerge from the void, gradually organizing into a living network of banks, fintechs, and payment systems. As the network forms, two lines of text appear:

**"Money moves fast."**  
**"Trust needs to move faster."**

The entire experience is cinematic, calm, and professional — designed to feel like the opening of a premium financial technology film.

## Tech Stack

- **Frontend**: Next.js 14 (React 18)
- **3D Graphics**: Three.js + React Three Fiber
- **Styling**: Tailwind CSS
- **Architecture**: Modular, extensible components for Phase 2+

## Features (Phase 1)

✅ Dark cinematic financial environment  
✅ GPU-optimized particle system (2000+ particles)  
✅ Abstract financial network nodes (Banks, FinTech, Payment Network, Merchant)  
✅ Animated data streams between nodes  
✅ Cinematic camera movement with mouse parallax  
✅ Elegant minimal typography integration  
✅ Scroll-driven storytelling preparation (Phase 2 anchor)  
✅ Performance optimized (BufferGeometry, responsive DPR)  
✅ Mobile-friendly fallbacks  
✅ Zero console errors

## Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- Modern browser with WebGL support

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
# http://localhost:3000
```

### Production Build

```bash
npm run build
npm start
```

## Architecture

### Component Structure

```
app/
├── components/
│   └── EtimaadPhase1.jsx       # Main scene component
├── globals.css                  # Global styles & Tailwind
├── layout.js                    # Root layout
├── page.js                      # Homepage (dynamic import)
│
tailwind.config.js              # Tailwind configuration
next.config.js                  # Next.js configuration
package.json                    # Dependencies
```

### Key Components (in EtimaadPhase1.jsx)

#### **ParticleField**
Reusable particle system with:
- 2000+ GPU-optimized particles
- Smooth physics-based movement
- Attraction to target positions
- Used for emerging data visualization
- Can be extended to form shapes, text, shields, etc.

```jsx
<ParticleField 
  ref={particleRef} 
  count={2000} 
  speed={0.8} 
  scale={1.2} 
/>
```

#### **NetworkNode**
Abstract, elegant financial infrastructure node:
- Rotating icosahedron geometry
- Emissive glow shell
- Customizable color and intensity
- No external 3D assets (procedural)

```jsx
<NetworkNode 
  position={[0, 0, 10]} 
  label="PAYMENT NETWORK" 
  size={1.5} 
  color="#64b5f6" 
/>
```

#### **CinematicCamera**
Smart camera controller:
- Slow forward movement into the scene
- Mouse-based parallax influence
- Smooth return to original state
- Preparation for scroll-driven transitions

#### **DataStream**
Animated particles flowing between network nodes:
- Continuous loop along connection path
- Represents live transaction flow
- Synced with other streams

#### **NarrativeText**
Minimal, integrated typography:
- "Money moves fast." (appears at t=2s)
- "Trust needs to move faster." (appears at t=5s)
- Opacity fade-in, not pop-in
- Overlaid on 3D scene

## Customization

### Change Colors

Edit `app/components/EtimaadPhase1.jsx`:

```jsx
// Particle color
<pointsMaterial color="#64b5f6" />  // Current: light blue

// Node color
color="#64b5f6"  // Change to your brand blue

// Background
<color attach="background" args={['#000a14']} />  // Very dark navy
```

### Adjust Speed/Scale

```jsx
// Particle movement speed (0-1, lower = slower)
<ParticleField speed={0.8} />

// Particle count (2000 is balanced for performance)
<ParticleField count={2000} />

// Camera movement speed (in CinematicCamera)
const moveForward = t * 0.15;  // Adjust multiplier for faster/slower
```

### Modify Typography

```jsx
// In NarrativeText component
<h1 className="text-5xl md:text-7xl ...">
  Money moves fast.
</h1>

// Change timing (milliseconds)
setTimeout(() => setVisibleTexts(['money']), 2000);  // 2 second delay
setTimeout(() => setVisibleTexts(['money', 'trust']), 5000);  // 5 second delay
```

### Add More Network Nodes

```jsx
const [nodePositions, setNodePositions] = useState({
  bank_a: [-15, 5, 0],
  bank_b: [15, 5, 0],
  fintech: [-10, -10, 5],
  payment_network: [0, 0, 10],
  merchant: [10, -10, 5],
  // Add your node here
  regulatory_hub: [0, 15, -5],
});

// Add connection
connections.push(['regulatory_hub', 'payment_network']);
```

## Performance Optimization

This experience is built for performance:

- **GPU Rendering**: All particles use `BufferGeometry` and GPU-accelerated point rendering
- **Efficient Updates**: Position updates only touch necessary attributes
- **Responsive DPR**: Device pixel ratio capped at 1.5 for mobile
- **Fog**: Helps with depth perception and reduces far-plane rendering
- **No Unnecessary Re-renders**: React components are memoized where needed
- **Resource Cleanup**: Three.js geometries and materials are properly disposed

**Target Performance**:
- 60 FPS on modern desktops
- 30-45 FPS on mobile devices
- Sub-100ms load time

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 15+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Phase 2 Preparation

The scroll detection is ready for Phase 2:

```jsx
const [scrollProgress, setScrollProgress] = useState(0);

// Scroll progress is normalized to 0-1
// Phase 2 can use this to trigger transaction deep-dive
```

The hidden scroll anchor at the bottom prepares the camera transition point. When you build Phase 2, the camera will smoothly focus on a single transaction particle and begin the investigation story.

## Known Limitations & Future Improvements

### Phase 1 Limitations (By Design)
- No interaction beyond mouse parallax (intentional for immersion)
- Text appears on fixed schedule (not scroll-triggered yet)
- Single network configuration (ready for dynamic data in Phase 2)

### Phase 2+ Roadmap
- **Scroll-driven camera targeting** — Focus on individual transactions
- **Transaction investigation UI** — AI insights, fraud detection, compliance data
- **Multi-agent visualization** — Show fraud, risk, FATF agents at work
- **Dynamic particle formations** — Particles form transaction paths, security shields
- **Mobile-optimized touch interactions** — Swipe-based investigation
- **Real-time data integration** — Connect to actual Etimaad platform APIs

## Debugging

### No particles visible?
- Check that particles have opacity > 0
- Verify camera is positioned to see particles (should start at z=35)
- Check browser console for WebGL errors

### Performance issues?
- Reduce particle count: `count={1000}`
- Reduce DPR: `dpr={1}` instead of `Math.min(window.devicePixelRatio, 1.5)`
- Disable fog: Remove `<fog>` element

### Text not appearing?
- Check browser console for errors
- Verify NarrativeText component is rendering
- Ensure timeouts are firing (check setTimeout delays)

## Browser Console

After loading, you should see **zero console errors**. If you see warnings from Three.js, they are typically safe to ignore (WebGL capability checks, deprecation notices).

## License

This Phase 1 foundation is built for Etimaad and the NIC Karachi Cohort 16. Architecture is modular and extensible — Phase 2 and beyond build directly on this foundation without rewriting the core systems.

---

**Built by**: Burair Hasan  
**For**: Etimaad AI Security  
**Status**: Phase 1 Complete ✓  
**Next**: Phase 2 - Transaction Deep Dive  

Questions? Review the component documentation inline in `EtimaadPhase1.jsx`.
