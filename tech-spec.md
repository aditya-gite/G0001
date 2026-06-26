# Y.N Classes — Technical Specification

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19.1.0 | UI framework |
| react-dom | ^19.1.0 | DOM renderer |
| vite | ^6.3.0 | Build tool |
| @vitejs/plugin-react | ^4.5.0 | Vite React integration |
| tailwindcss | ^4.1.0 | Utility CSS |
| @tailwindcss/vite | ^4.1.0 | Tailwind Vite plugin |
| gsap | ^3.12.7 | Animation engine (ScrollTrigger, SplitText — all free) |
| lenis | ^1.2.3 | Smooth scroll |
| three | ^0.175.0 | 3D engine for hero scene |
| @fontsource-variable/anek-latin | ^5.2.0 | Variable font |
| lucide-react | ^0.510.0 | Icon library |
| imagesloaded | ^5.0.0 | Image load detection for grid init |
| typescript | ^5.8.0 | Type safety |
| @types/react | ^19.1.0 | React types |
| @types/react-dom | ^19.1.0 | React DOM types |
| @types/three | ^0.175.0 | Three.js types |

## Component Inventory

### Layout

| Component | Source | Reuse | Notes |
|-----------|--------|-------|-------|
| Navbar | Custom | Single | Fixed top bar with blur backdrop, brand, nav links, CTA |
| Footer | Custom | Single | 4-column link grid + bottom bar |

### Sections

| Component | Source | Notes |
|-----------|--------|-------|
| HeroSection | Custom | Split layout: text left (55%), Three.js canvas right (45%). Contains heading, subtitle, CTA group. |
| AboutSection | Custom | 40/60 asymmetric split. Left sticky image, right scrollable text with stats row. |
| CoursesSection | Custom | Bento grid (10 columns) with scroll-velocity deformation. 7 course cards with background images. |
| ResultsSection | Custom | 3-column grid of result cards (photo + rank + college). |
| GallerySection | Custom | 3-column asymmetric masonry grid, 8 images. |
| TestimonialsSection | Custom | Horizontal draggable carousel of glassmorphism cards. |
| ContactSection | Custom | 50/50 split: info+map left, form right. |

### Reusable Components

| Component | Source | Used By | Notes |
|-----------|--------|---------|-------|
| NeonButton | Custom | Hero, Navbar, Contact, Results | Button with neonPulseGlow animation. Two variants: primary (cyan bg) and secondary (border). |
| SectionHeader | Custom | About, Courses, Results, Gallery, Testimonials, Contact | Eyebrow label (neonPulseText) + H2 + optional subtitle. Consistent spacing and typography. |
| GlassCard | Custom | Testimonials | Glassmorphism card with backdrop-filter. |
| CourseCard | Custom | CoursesSection | Bento item with background image, title, hover overlay, cyan glow border. |
| ResultCard | Custom | ResultsSection | Card with student photo, name, exam, rank, college. |

### Hooks

| Hook | Purpose |
|------|---------|
| useThreeScene | Manages Three.js lifecycle: init, animate, resize, dispose. Returns canvas ref. |
| useLenis | Initializes Lenis smooth scroll, connects to GSAP ScrollTrigger ticker. |
| useVelocityGrid | Attaches scroll-velocity-based scaleY deformation to bento grid items. |

## Animation Implementation

| Animation | Library | Approach | Complexity |
|-----------|---------|----------|------------|
| Neon pulse (CSS keyframes) | CSS only | Three @keyframes (neonPulse, neonPulseGlow, neonPulseText) applied via classes. Pure CSS, no JS. | Low |
| 3D wireframe matrix + traces | Three.js (vanilla) | Scene with PlaneGeometry grid, CatmullRomCurve3 tube traces, BufferGeometry particle sparks, ConeGeometry sweep light, orbiting camera. Imperative animate loop via useEffect. | **High** 🔒 |
| Hero text entrance | GSAP | H1 lines stagger from y:60, opacity:0. Subtitle+CTAs fade after 0.6s delay. power3.out. | Low |
| About image entrance | GSAP | Image from x:-60, opacity:0. Text elements stagger y:30. | Low |
| Bento grid velocity deformation | GSAP + Lenis | Scroll velocity read from lenis.velocity, lerped, applied as scaleY to item-inner elements. Decay on stop. | **Medium** |
| Bento card reveal | GSAP ScrollTrigger | batch: scaleY:0 → 1, elastic.out(1, 0.8), stagger 0.03. Trigger at top 85%. | Low |
| Result card flip | GSAP ScrollTrigger | rotateY:-90deg → 0, back.out(1.7), stagger 0.15s. | Low |
| Gallery image reveal | GSAP ScrollTrigger | opacity:0, y:40 → visible, stagger 0.1s, power2.out. | Low |
| Testimonial carousel slide | GSAP | Cards from x:60, opacity:0, stagger 0.1s. Auto-scroll + drag via custom implementation. | Medium |
| Contact column entrance | GSAP ScrollTrigger | Left from x:-40, right from x:40, power3.out. | Low |
| Footer stagger | GSAP ScrollTrigger | Columns from y:20, opacity:0, stagger 0.1s. | Low |
| Nav hover transitions | CSS | Color transition to #00d4ff, 0.2s ease. | Low |
| Gallery image hover | CSS | scale(1.03), transition 0.4s. | Low |
| Course card hover | CSS | translateY(-4px) + cyan box-shadow glow. | Low |

## State & Logic

This is a primarily presentational site. No complex state management is needed. All interactions are handled locally via:

- **Lenis scroll instance**: Created once at app root, passed implicitly via global scroll. Lenis velocity is read (not subscribed to) in the velocity grid hook on the scroll event handler.
- **Three.js scene lifecycle**: Self-contained in `useThreeScene` hook. No React state — all Three.js objects are local to the useEffect closure and disposed on cleanup. No React↔Three.js data flow.
- **Testimonial carousel drag**: Custom drag state (isDragging, startX, scrollLeft) via useRef. No external carousel library.
- **Contact form**: Uncontrolled inputs (no state) — native form submission. No validation logic required.

## Other Key Decisions

### Three.js approach: vanilla (not R3F)
The hero 3D scene is a single self-contained canvas with an imperative animation loop, dynamic object creation/destruction (traces, sparks), and no React-driven state changes. Vanilla Three.js via `useEffect` is simpler and avoids R3F's reconciler overhead and context isolation complexity. The canvas element is rendered by React, all 3D content is managed imperatively inside the effect.

### Font loading strategy
Anek Latin variable font loaded via `@fontsource-variable/anek-latin` for the full 300–500 weight range. Single font file, woff2 format. Import in the app entry point.

### Image preloading for bento grid
`imagesloaded` utility waits for all course card background images to finish loading before initializing ScrollTrigger batch animations. Prevents layout shift and incorrect trigger positions.

### Scroll-velocity grid: RAF loop approach
The velocity→skew bridge runs on its own `requestAnimationFrame` loop (separate from Lenis's internal loop) to read `lenis.velocity`, apply lerp smoothing, and write `gsap.set()` transforms. This avoids coupling with React render cycles.
