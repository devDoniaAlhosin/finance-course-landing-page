# Boardroom Essentials | Finance for Business Leaders

**A practical finance program for business managers. Master the numbers that drive your business.**

## Author
**Donia Alhosin**

## Project Description
This is a **landing page** for the Boardroom Essentials finance program. Stop being surprised by your numbers. This landing page helps business managers and leaders without a finance background to master pricing, cost, and growth decisions with confidence.

The landing page is a single-page application (SPA) built with React and TypeScript, featuring a modern, responsive design with smooth animations and interactive components.

## Technologies Used
This project is built with:
- **[Vite](https://vitejs.dev/)** - Fast build tool and development server
- **[React](https://react.dev/)** - UI library for building user interfaces
- **[TypeScript](https://www.typescriptlang.org/)** - Typed superset of JavaScript
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[shadcn/ui](https://ui.shadcn.com/)** - Re-usable component library built on Radix UI
- **[Framer Motion](https://www.framer.com/motion/)** - Animation library for React
- **[React Router](https://reactrouter.com/)** - Client-side routing
- **[TanStack Query](https://tanstack.com/query)** - Data fetching and state management
- **[Lucide React](https://lucide.dev/)** - Icon library

## Project Structure

```
finance-essentials/
├── public/                    # Static assets
│   ├── favicon.png
│   ├── placeholder.svg
│   └── robots.txt
├── src/
│   ├── components/            # React components
│   │   ├── landing/          # Landing page sections
│   │   │   ├── Navbar.tsx                    # Navigation bar
│   │   │   ├── HeroSection.tsx               # Hero/header section
│   │   │   ├── PainSection.tsx               # Problem/pain points section
│   │   │   ├── SolutionSection.tsx           # Solution showcase
│   │   │   ├── AudienceSection.tsx           # Target audience section
│   │   │   ├── InstructorSection.tsx         # Instructor profile
│   │   │   ├── TestimonialsSection.tsx       # Customer testimonials
│   │   │   ├── ProgramValueSection.tsx       # Program features/benefits
│   │   │   ├── PricingSection.tsx            # Pricing information
│   │   │   ├── FinalCTASection.tsx           # Final call-to-action
│   │   │   └── Footer.tsx                    # Footer component
│   │   ├── ui/               # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   └── ... (40+ UI components)
│   │   └── NavLink.tsx       # Navigation link component
│   ├── hooks/                # Custom React hooks
│   │   ├── use-mobile.tsx    # Mobile detection hook
│   │   └── use-toast.ts      # Toast notification hook
│   ├── lib/                  # Utility functions
│   │   └── utils.ts          # Helper functions (cn, etc.)
│   ├── pages/                # Page components
│   │   ├── Index.tsx         # Main landing page
│   │   └── NotFound.tsx      # 404 error page
│   ├── App.tsx               # Main app component with routing
│   ├── App.css               # Global app styles
│   ├── main.tsx              # Application entry point
│   ├── index.css             # Global styles and CSS variables
│   └── vite-env.d.ts         # Vite type definitions
├── .gitignore
├── components.json            # shadcn/ui configuration
├── eslint.config.js          # ESLint configuration
├── index.html                # HTML template
├── package.json              # Dependencies and scripts
├── postcss.config.js         # PostCSS configuration
├── tailwind.config.ts        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
├── tsconfig.app.json         # App-specific TypeScript config
├── tsconfig.node.json        # Node-specific TypeScript config
└── vite.config.ts            # Vite configuration
```

## Component Architecture

### Landing Page Sections (`src/components/landing/`)

The landing page is composed of 11 main sections, each serving a specific purpose in the conversion funnel:

1. **Navbar** - Fixed navigation bar with links to sections and CTA buttons
2. **HeroSection** - Main hero area with headline, subheadline, and primary CTA
3. **PainSection** - Highlights the problems/pain points the program solves
4. **SolutionSection** - Presents the solution and program overview
5. **AudienceSection** - Defines the target audience (who this is for)
6. **InstructorSection** - Showcases the instructor's credentials and expertise
7. **TestimonialsSection** - Social proof through customer testimonials
8. **ProgramValueSection** - Detailed breakdown of program features and benefits
9. **PricingSection** - Pricing information and enrollment CTA
10. **FinalCTASection** - Final call-to-action before footer
11. **Footer** - Footer with links, contact info, and legal information

### UI Components (`src/components/ui/`)

The project uses shadcn/ui components built on Radix UI primitives. These are accessible, customizable components including:
- Form components (Button, Input, Select, Checkbox, etc.)
- Layout components (Card, Separator, Sheet, etc.)
- Feedback components (Toast, Alert, Dialog, etc.)
- Navigation components (Tabs, Accordion, etc.)

### Pages (`src/pages/`)

- **Index.tsx** - Main landing page that composes all landing sections
- **NotFound.tsx** - 404 error page for unmatched routes

## Key Features

### Animations
- **Framer Motion** is used throughout for smooth scroll-triggered animations
- Components animate into view as users scroll
- Interactive hover and click animations on buttons and cards
- Custom animations defined in `tailwind.config.ts` (glow-pulse, fade-in, slide-up, etc.)

### Responsive Design
- Mobile-first approach with Tailwind CSS breakpoints
- Responsive grid layouts that adapt to screen size
- Mobile-specific components (e.g., mobile navigation menu)
- Desktop-specific features (e.g., sticky sidebar in ProgramValueSection)

### Styling System
- **CSS Variables** for theming (defined in `src/index.css`)
- **Tailwind CSS** utility classes for styling
- Custom color palette with primary, secondary, accent colors
- Dark mode support (configured but not actively used)
- Custom animations and keyframes

### Routing
- **React Router** for client-side routing
- Single route (`/`) for the landing page
- Catch-all route (`*`) for 404 errors

## Configuration Files

### `vite.config.ts`
- Configures Vite build tool
- Sets up path aliases (`@` → `./src`)
- Configures development server (port 8080, host `::`)

### `tailwind.config.ts`
- Tailwind CSS configuration
- Custom color palette using CSS variables
- Custom animations and keyframes
- Container settings and responsive breakpoints

### `tsconfig.json`
- TypeScript compiler configuration
- Path aliases for imports
- Strict type checking enabled

### `components.json`
- shadcn/ui configuration
- Defines component paths and styling approach

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```sh
   git clone <YOUR_GIT_URL>
   ```

2. Navigate to the project directory:
   ```sh
   cd finance-essentials
   ```

3. Install dependencies:
   ```sh
   npm install
   ```

4. Start the development server:
   ```sh
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:8080`

## Scripts

- `npm run dev` - Start the development server (runs on port 8080)
- `npm run build` - Build for production (outputs to `dist/`)
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## Development Guidelines

### Adding New Components
- Landing page sections go in `src/components/landing/`
- Reusable UI components go in `src/components/ui/`
- Use TypeScript for all components
- Follow existing component patterns and structure

### Styling
- Use Tailwind CSS utility classes
- Use CSS variables for colors (defined in `src/index.css`)
- Add custom animations in `tailwind.config.ts` if needed
- Follow mobile-first responsive design principles

### Animations
- Use Framer Motion for component animations
- Use `whileInView` for scroll-triggered animations
- Keep animations subtle and performant

### Code Organization
- Keep components focused and single-purpose
- Extract reusable logic into custom hooks
- Use TypeScript interfaces for props and data structures
- Follow React best practices (functional components, hooks)

## Build & Deployment

1. Build for production:
   ```sh
   npm run build
   ```

2. The production build will be in the `dist/` directory

3. Deploy the `dist/` directory to your hosting service (Vercel, Netlify, etc.)

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Responsive design works on all screen sizes

## License

This project is private and proprietary.
