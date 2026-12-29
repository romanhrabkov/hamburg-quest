# Hamburg Quest - Interactive City Exploration

A modern web application that transforms Hamburg exploration into an engaging, interactive adventure through location-based quests, stories, and challenges.

## Features

- 🗺️ **Interactive Map**: Real-time GPS integration with beautiful, responsive mapping
- 📍 **Location-Based Quests**: Unlock content when you physically visit Hamburg landmarks
- 📚 **Rich Storytelling**: Discover Hamburg's history through immersive narratives
- 🧩 **Interactive Quizzes**: Test your knowledge with location-triggered challenges
- 🎯 **Progressive Unlocking**: Complete quests to unlock new locations and stories
- 📱 **Mobile-First**: Optimized for mobile exploration with Apple-level polish
- 🎨 **Beautiful UI**: Smooth animations and modern design principles

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Maps**: Leaflet with React-Leaflet
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hamburg-quest
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Location Permission

The app requires location access to provide the full experience. When prompted, please allow location access for:
- Proximity-based quest unlocking
- Real-time position tracking
- Distance calculations to landmarks

## Project Structure

```
src/
├── app/                 # Next.js app router pages
├── components/          # React components
├── data/               # Static data (locations, quests)
├── lib/                # Utility functions
├── types/              # TypeScript type definitions
└── styles/             # Global styles
```

## Quest System

The quest system is built around Hamburg's most iconic locations:

- **Speicherstadt**: UNESCO World Heritage warehouse district
- **HafenCity**: Modern urban development with Elbphilharmonie
- **Landungsbrücken**: Historic maritime gateway
- **Fischmarkt**: Traditional Sunday morning market
- **Reeperbahn**: Famous entertainment district
- **Planten un Blomen**: Beautiful botanical gardens
- **Rathaus**: Neo-Renaissance town hall
- **St. Michaelis**: Iconic baroque church

Each location features:
- Historical narratives and stories
- Interactive quiz challenges  
- Achievement system with badges
- Progressive content unlocking

## Development

### Building for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly on mobile devices
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Hamburg tourism data and historical information
- OpenStreetMap for mapping data
- The Hamburg community for inspiration and stories
