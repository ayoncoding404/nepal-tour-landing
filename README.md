# 🏔️ Nepal Tour Landing Page

A stunning, interactive 3D landing page showcasing Nepal's breathtaking beauty through immersive web experiences. Features dynamic 3D elements, smooth animations, and responsive design.

![Nepal Tour Landing](https://img.shields.io/badge/Status-Live-brightgreen)
![React](https://img.shields.io/badge/React-18+-blue)
![Three.js](https://img.shields.io/badge/Three.js-3D-orange)
![GSAP](https://img.shields.io/badge/GSAP-Animations-green)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-blue)

## ✨ Features

- **🎯 Interactive 3D Environment**: Dynamic parachute, floating clouds, and particle snow effects
- **🎨 Smooth Animations**: GSAP-powered scroll triggers and timeline animations
- **📱 Fully Responsive**: Optimized for all devices and screen sizes
- **🎪 Mouse Parallax**: Interactive mouse-following effects and glowing elements
- **⚡ Performance Optimized**: Modular component architecture for fast loading
- **🎬 Immersive UI**: Beautiful gradients, custom typography, and visual effects

## 🚀 Tech Stack

- **Frontend**: React 18+ with JSX
- **3D Graphics**: Three.js with React-Three-Fiber
- **Animations**: GSAP (GreenSock) with ScrollTrigger
- **Styling**: Tailwind CSS with custom components
- **Build Tool**: Vite with hot module replacement
- **Fonts**: Inter, Montserrat, Oswald from Google Fonts

## 📁 Project Structure

```
src/
├── App.jsx                 # Main application component (58 lines!)
├── hooks/
│   └── useMousePosition.jsx # Global mouse tracking hook
├── components/
│   ├── 3d/                 # Three.js 3D components
│   │   ├── Scene3D.jsx     # Main 3D scene orchestrator
│   │   ├── FallingParachute.jsx # Animated 3D parachute model
│   │   ├── SnowEffect.jsx  # Particle snow system
│   │   └── FloatingClouds.jsx # Dynamic cloud effects
│   └── sections/           # Page section components
│       ├── HeroSection.jsx # Main hero with interactions
│       ├── Timeline.jsx    # Adventure timeline
│       ├── ImageGallery.jsx # Photo gallery with animations
│       ├── CountdownTimer.jsx # Event countdown
│       ├── QuoteSection.jsx # Inspirational quotes
│       ├── AetherSection.jsx # Reusable section wrapper
│       └── AetherSections.jsx # Grouped content sections
└── assets/
    └── cj.glb              # 3D parachute model file
```

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/ayoncoding404/nepal-tour-landing.git
   cd nepal-tour-landing
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 📦 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build production bundle
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## 🎯 Key Improvements (Recent Refactoring)

This project was recently refactored from a monolithic structure to a clean, modular architecture:

- **📉 96% Code Reduction**: Main App.jsx reduced from 1,862 lines to 58 lines
- **🏗️ Modular Components**: Extracted 12+ reusable components
- **🎨 Better Organization**: Logical separation of 3D, sections, and hooks
- **⚡ Improved Performance**: Cleaner imports and optimized rendering
- **👥 Team-Ready**: Enhanced maintainability for collaborative development

## 🌟 Component Highlights

### 3D Components
- **Scene3D**: Orchestrates all 3D elements with proper lighting and camera setup
- **FallingParachute**: Animated 3D model with physics-based movement
- **FloatingClouds**: Procedural cloud generation with wind effects
- **SnowEffect**: Particle system with realistic snow physics

### Interactive Sections
- **HeroSection**: Mouse-responsive elements with glowing effects
- **Timeline**: GSAP-animated adventure milestones
- **ImageGallery**: Smooth image transitions and hover effects
- **CountdownTimer**: Live countdown with Framer Motion animations

## 🎨 Design Features

- **Nepal Color Palette**: Authentic colors inspired by Nepal's flag
- **Custom CSS Variables**: Consistent theming throughout
- **Backdrop Blur Effects**: Modern glassmorphism design
- **Responsive Typography**: Scales beautifully across all devices
- **Smooth Scrolling**: Enhanced user experience with scroll animations

## 🔧 Development

Built with modern web development best practices:

- **ES6+ JavaScript**: Modern syntax and features
- **Component-Based Architecture**: Reusable and maintainable code
- **Custom Hooks**: Extracted logic for mouse tracking and animations
- **CSS-in-JS**: Tailwind utility classes with custom styling
- **Hot Module Replacement**: Instant updates during development

## 🌐 Browser Support

- **Chrome 90+**
- **Firefox 88+**
- **Safari 14+**
- **Edge 90+**

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

## 📞 Contact

For questions or feedback about this Nepal Tour Landing page, please open an issue or reach out to the maintainers.

---

**Experience the beauty of Nepal through cutting-edge web technology** 🏔️✨
