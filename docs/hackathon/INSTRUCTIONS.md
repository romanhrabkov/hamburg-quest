# Hamburg Quest - Setup Instructions

## Prerequisites

Before running Hamburg Quest, you'll need:

1. **Node.js 18+** - Download from [nodejs.org](https://nodejs.org/)
2. **npm or yarn** - Comes with Node.js

## Installation Steps

1. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

4. **Allow location access when prompted** for the full experience

## Features Available in MVP

✅ **Interactive Map with GPS Integration**
- Real-time location tracking
- Hamburg landmarks with custom markers
- Smooth map interactions with Leaflet

✅ **Location-Based Quest System**
- 8 authentic Hamburg locations (Speicherstadt, HafenCity, etc.)
- Proximity-based unlocking (100m radius)
- Progressive quest completion

✅ **Rich Storytelling & Quiz System**
- Historical narratives for each location
- Interactive quizzes with explanations
- Achievement system with badges and points

✅ **Apple-Level UI/UX Polish**
- Smooth Framer Motion animations
- Mobile-first responsive design
- Beautiful gradients and modern styling
- Touch-optimized interactions

✅ **Offline Support & Error Handling**
- Offline indicator
- Graceful error boundaries
- Location permission handling

## Mobile Experience

The app is optimized for mobile devices with:
- Touch-friendly 44px minimum touch targets
- Safe area handling for notched devices
- Prevented zoom on inputs
- Smooth scrolling and overscroll behavior

## Quest Categories

- **Historical**: Speicherstadt, Rathaus, St. Michaelis
- **Cultural**: HafenCity, Reeperbahn, Planten un Blomen  
- **Maritime**: Landungsbrücken
- **Culinary**: Fischmarkt

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Architecture

- **Framework**: Next.js 14 with App Router
- **Maps**: Leaflet + React-Leaflet
- **Animations**: Framer Motion
- **Styling**: Tailwind CSS
- **Language**: TypeScript

The app follows modern React patterns with proper error boundaries, loading states, and responsive design principles.
