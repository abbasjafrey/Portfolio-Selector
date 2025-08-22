# GFG Portfolio Selector

## Project Overview
- **Name**: Ghulam Faruque Group Portfolio Website Concepts
- **Goal**: Three distinct high-fidelity homepage variations for corporate portfolio website
- **Target Audience**: Global investors, CFOs, CEOs, and high-level stakeholders
- **Features**: Interactive concept selector with three unique design approaches

## Live Demo URLs
- **Portfolio Selector**: `/vertexvisionconceptsforgfg`
- **Concept 1 - Established & Unwavering**: `/concept/established`
- **Concept 2 - Global & Dynamic**: `/concept/global` (Viriya Energy-inspired design)
- **Concept 3 - Artisan & Exclusive**: `/concept/artisan`

## Three Distinct Concepts

### Concept 1: The Established & Unwavering
- **Design Philosophy**: Conveys trust, legacy, and an unshakeable foundation built over decades
- **Key Features**:
  - Parallax scrolling effects with SimpleParallax.js
  - Instrument Serif + Outfit typography
  - Deep green and blue color palette
  - Timeline showcase of company milestones
  - Interactive financial charts with Chart.js
  - Leadership profiles with actual GFG executives

### Concept 2: The Global & Dynamic (Newly Revamped)
- **Design Philosophy**: Forward-thinking, innovative, and interconnected global leadership
- **Inspiration**: Viriya Energy's clean, minimalist aesthetic
- **Key Features**:
  - "Fit for Purpose" hero messaging
  - Syne + Inter modern typography
  - Clean white backgrounds with gradient accents
  - GSAP animations with ScrollTrigger
  - Card-based company showcases
  - Interactive global presence map
  - Custom cursor effects
  - Smooth hover animations

### Concept 3: The Artisan & Exclusive
- **Design Philosophy**: Curated portfolio of bespoke, high-quality ventures with attention to detail
- **Key Features**:
  - Magazine-style luxury editorial design
  - Dark, sophisticated color scheme
  - Premium typography and spacing
  - Feature stories layout
  - Exclusive project showcases
  - Artisan craftsmanship messaging

## Technology Stack
- **Backend**: Hono Framework with TypeScript
- **Deployment**: Cloudflare Pages (Edge-optimized)
- **Styling**: Tailwind CSS
- **Animations**: GSAP, ScrollTrigger, SimpleParallax.js
- **Data Visualization**: Chart.js
- **Process Management**: PM2
- **Build Tool**: Vite

## Project Structure
```
gfg-portfolio/
├── src/
│   ├── index.tsx           # Main routing and portfolio selector
│   └── concepts/
│       ├── established.tsx # Concept 1: Traditional corporate
│       ├── global.tsx      # Concept 2: Modern global (Viriya-inspired)
│       └── artisan.tsx     # Concept 3: Luxury magazine style
├── public/                 # Static assets
├── dist/                   # Build output
├── ecosystem.config.cjs    # PM2 configuration
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
├── vite.config.ts         # Vite configuration
└── wrangler.jsonc         # Cloudflare configuration
```

## Installation & Setup

```bash
# Clone the repository
git clone https://github.com/abbasjafrey/Portfolio-Selector.git
cd Portfolio-Selector

# Install dependencies
npm install

# Build the project
npm run build

# Run development server
npm run dev

# Deploy to Cloudflare Pages
npm run deploy
```

## Features Implemented
- ✅ Three distinct homepage concepts
- ✅ Authentic GFG content and branding
- ✅ Real company logos from all 7 GFG companies
- ✅ Actual facility images from GFG operations
- ✅ Interactive data visualizations
- ✅ Responsive design for all devices
- ✅ WordPress-friendly semantic HTML
- ✅ Clean, maintainable code structure
- ✅ Edge-optimized performance

## WordPress Integration
The HTML output is clean and semantic, making it easy to:
1. Extract HTML sections for WordPress templates
2. Convert to PHP templates
3. Integrate with WordPress custom fields
4. Maintain the design integrity in CMS

## Credits
**Crafted for GFG by**: Vertex Vision
- Digital Excellence • Strategic Design • Innovation

## License
Proprietary - Developed exclusively for Ghulam Faruque Group

## Contact
For questions or support, contact Vertex Vision team.