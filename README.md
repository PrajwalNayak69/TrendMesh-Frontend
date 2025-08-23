# Semantic Explorer

A Next.js 14 + TypeScript + TailwindCSS application for exploring semantic connections in knowledge.

## Features

- **SearchBar Component**: Responsive search with focus animations and navigation to explore page
- **HotTopics Component**: Horizontal scroll cards with momentum pulse animations
- **RecommendedTiles Component**: Grid layout with category badges and hover effects
- **Explore Page**: Interactive mesh placeholder with query parameter support

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- TailwindCSS
- Framer Motion (animations)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── explore/
│   │   └── page.tsx          # Explore page with query params
│   ├── globals.css           # Global styles and animations
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/
│   ├── HotTopics.tsx         # Hot topics horizontal scroll
│   ├── RecommendedTiles.tsx  # Recommended content grid
│   └── SearchBar.tsx         # Search input with animations
├── data/
│   └── mockData.ts           # Mock data for development
└── types/
    └── index.ts              # TypeScript interfaces
```

## Features Details

### SearchBar Component
- Centered, responsive design
- Focus animations (scale up + shadow)
- Submits to `/explore?q=<term>`
- Controlled input with validation

### HotTopics Component
- Horizontal scroll on mobile
- Momentum pulse animations based on topic heat
- Click navigation to explore page
- Progress bars for momentum visualization

### RecommendedTiles Component
- Responsive grid layout (1/2/3 columns)
- Color-coded category badges
- Truncated descriptions
- Hover animations and external link icons

### Explore Page
- Reads query parameter `q`
- Displays "Exploring: <query>" heading
- Interactive mesh placeholder
- Mock controls and related concepts

## Development Notes

### Mock Data
The app currently uses mock data from `data/mockData.ts`. Replace these with actual API calls:

```typescript
// TODO: Replace with real API calls
export const mockHotTopics: HotTopic[] = [...]
export const mockRecommendedTiles: RecommendedTile[] = [...]
```

### Animations
- Framer Motion for component animations
- Custom CSS keyframes for momentum pulses
- TailwindCSS utility classes for transitions

### Responsive Design
- Mobile-first approach
- Horizontal scroll for topics on mobile
- Responsive grid layouts
- Touch-friendly click targets

## Customization

### Colors
Modify the category color mapping in `RecommendedTiles.tsx`:

```typescript
const getCategoryColor = (category: string): string => {
  const colorMap: { [key: string]: string } = {
    'Health': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    // Add more categories...
  };
  return colorMap[category] || 'bg-gray-100 text-gray-800';
};
```

### Mock Data
Update `data/mockData.ts` with your own topics and tiles.

## Deployment

Build for production:
```bash
npm run build
npm start
```

## License

MIT License - feel free to use this project as a foundation for your semantic exploration tools.
