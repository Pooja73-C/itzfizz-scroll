# ITZFIZZ Hero Section Animation

Premium scroll-based hero section with smooth GSAP animations.

## Features

✅ Letter-spaced headline with staggered reveal
✅ Animated statistics counters
✅ Smooth scroll-driven parallax
✅ Floating visual element
✅ Premium motion quality with GSAP
✅ Lenis smooth scroll integration
✅ Fully responsive design

## Tech Stack

- **Next.js 14** (React 18)
- **Tailwind CSS** for styling
- **GSAP 3.12** for animations
- **ScrollTrigger** for scroll-based animations
- **Lenis** for smooth scrolling

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build

```bash
npm run build
npm start
```

## Animation Details

### Initial Load
- Headline fades in with upward motion (expo easing)
- Subtitle follows with slight delay
- Stats animate in with stagger effect
- Visual scales up smoothly

### Scroll-Based
- Image moves up and scales on scroll
- Content fades and moves with parallax effect
- Smooth scrubbing tied to scroll position

### Continuous
- Subtle floating animation on hero visual
- Counter animations trigger on viewport entry

## Performance

- Uses `transform` properties for GPU acceleration
- `will-change` applied to animated elements
- Smooth 60fps animations
- Optimized scroll event handling via Lenis
