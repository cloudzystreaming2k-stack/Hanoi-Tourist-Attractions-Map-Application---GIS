# 🗺️ Hanoi Tourist Map

A modern web-based map application to discover and explore the nearest tourist attractions in Hanoi. Built with Vite, React, TypeScript, and Leaflet.

## ✨ Features

### 🎯 Core Features
- **Interactive Map**: Real-time map display using Leaflet and OpenStreetMap
- **Geolocation**: Get your current location and find attractions near you
- **Distance Calculation**: Calculate distances from your location to all attractions using the Haversine formula
- **Attraction Search**: Search attractions by name, description, or address
- **Category Filtering**: Filter attractions by category (Temple, Lake, Museum, etc.)
- **Sorting Options**: Sort attractions by name, distance, or rating

### 🗺️ Map Features
- **User Location Marker**: Blue marker showing your current position
- **Attraction Markers**: Red markers for each tourist attraction
- **Popups**: Detailed information about each attraction with ratings and address
- **Responsive Map**: Full-screen interactive map with zoom and pan controls

### 📱 User Interface
- **Sidebar Panel**: Organized left panel with all search and listing controls
- **Responsive Design**: Optimized for desktop and mobile devices
- **Smooth Animations**: Transitions and visual feedback for better UX
- **Real-time Updates**: Instant map and list updates when filtering

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn installed

### Installation

1. **Clone or navigate to the project directory**
```bash
cd your-project-directory
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Building for Production

```bash
npm run build
```

Build output will be in the `dist/` directory.

## 📖 How to Use

### 1. **Find Your Location**
   - Click the "📍 Find My Location" button to enable geolocation
   - Your location will appear as a blue marker on the map
   - Distance information will be shown next to each attraction

### 2. **Search for Attractions**
   - Use the search bar to find attractions by name or address
   - Results update instantly as you type

### 3. **Filter by Category**
   - Use the category buttons to filter attractions (Temple, Lake, Museum, etc.)
   - Click "Reset Filters" to show all attractions again

### 4. **Sort Attractions**
   - Choose sorting method: Name, Distance (if location enabled), or Rating
   - The list updates immediately

### 5. **View Details**
   - Click on any attraction in the list or on the map
   - View detailed information including description, address, and rating
   - Selected attractions are highlighted

### 6. **Find Nearest Attractions**
   - After enabling location, click "⭐ Show Nearest (Top 10)" to show only the closest attractions
   - Click "📍 Show All Attractions" to see the full list again

## 🏛️ Attractions Included

The application includes 15 famous tourist attractions in Hanoi:

- **Hoàn Kiếm Lake** - Sacred lake with historical significance
- **Temple of Literature** - Vietnam's first national university (1070)
- **Ho Chi Minh Mausoleum** - Monumental tomb of Vietnam's founding president
- **Long Biên Bridge** - Historic bridge from 1902
- **Hanoi Opera House** - French colonial architectural masterpiece
- **Old Quarter (36 Streets)** - Historic commercial district
- **St. Joseph Cathedral** - Gothic cathedral from 1886
- **Thang Long Water Puppet Theatre** - Traditional Vietnamese art
- **Bat Trang Pottery Village** - Traditional ceramic village
- **Turtle Tower** - Historic symbol of longevity
- And more...

## 🛠️ Technology Stack

- **Vite** - Lightning-fast build tool
- **React 18** - UI library
- **TypeScript** - Type safety
- **Leaflet** - Interactive maps
- **React-Leaflet** - React bindings for Leaflet
- **OpenStreetMap** - Map data provider
- **CSS3** - Modern styling with responsive design

## 📐 Key Components

### `Map.tsx`
Renders the interactive Leaflet map with markers for user location and attractions.

### `AttractionList.tsx`
Displays a scrollable list of attractions with sorting and distance information.

### `SearchPanel.tsx`
Handles search and category filtering functionality.

### `LocationButton.tsx`
Manages geolocation request and displays location status.

### `locationUtils.ts`
Contains utility functions for:
- Haversine distance calculation
- Finding nearest attractions
- Filtering and searching attractions

## 🎨 Customization

### Adding New Attractions
Edit `src/data/attractions.ts` and add new entries:
```typescript
{
  id: 16,
  name: "Your Attraction",
  description: "Description here",
  lat: 21.xxxx,
  lng: 105.xxxx,
  category: "Category",
  address: "Address here",
  rating: 4.5,
}
```

### Changing Colors and Styles
- Update `src/App.css` for main layout colors
- Update component `.css` files for specific component styling
- Primary color: `#667eea` (blue-purple)
- Secondary color: `#764ba2` (purple)

### Adjusting Map Defaults
Edit the center and zoom in `src/components/Map.tsx`:
```typescript
const center: [number, number] = userLocation
  ? [userLocation.lat, userLocation.lng]
  : [21.0285, 105.8544]; // Default location
```

## 📝 Project Structure

```
src/
├── components/          # React components
│   ├── Map.tsx         # Leaflet map component
│   ├── AttractionList.tsx
│   ├── SearchPanel.tsx
│   ├── LocationButton.tsx
│   └── *.css           # Component styles
├── data/
│   └── attractions.ts  # Tourist attractions database
├── utils/
│   └── locationUtils.ts # Distance and search utilities
├── App.tsx             # Main app component
├── App.css             # App styles
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## 🌐 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers with geolocation support

## ⚠️ Notes

- **Geolocation**: Requires HTTPS in production or localhost for development
- **Map Source**: Uses OpenStreetMap (free, open-source)
- **Distance Calculation**: Uses Haversine formula for accurate distance computation

## 📄 License

This project is open source and available for educational and personal use.

## 🤝 Contributing

Feel free to extend this project by:
- Adding more attractions to the database
- Implementing additional filters
- Adding route planning between attractions
- Integrating with actual tourism APIs
- Improving the UI/UX

## 📞 Support

For issues or questions, please check the code comments in each component for detailed explanations of functionality.
