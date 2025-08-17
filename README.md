# Google Flights Clone

A modern flight search application built with React, Material-UI, and the Sky Scrapper API. This application allows users to search for flights, compare prices, and view detailed flight information.

## Features

### ✈️ Flight Search
- **Round Trip & One Way** flights
- **Flexible Date Selection** with date picker
- **Multiple Passenger Types** (Adults, Children, Infants)
- **Cabin Class Selection** (Economy, Premium Economy, Business, First Class)
- **Real-time Airport Search** with autocomplete
- **Airport Swap** functionality

### 🎨 Modern UI/UX
- **Responsive Design** that works on all devices
- **Material-UI Components** for consistent styling
- **Loading States** and error handling
- **Interactive Flight Cards** with detailed information
- **Advanced Filtering** and sorting options

### 🔧 Technical Features
- **React Query** for efficient data fetching and caching
- **Debounced Search** for better performance
- **Error Boundaries** for robust error handling
- **TypeScript-like** prop validation
- **Modular Component Architecture**

## API Integration

The application uses the **Sky Scrapper API** (via RapidAPI) for:
- Airport search and autocomplete
- Flight search with multiple endpoints
- Real-time flight data
- Price information

### API Endpoints Used
- `/flights/searchAirport` - Search airports by query
- `/flights/getNearByAirports` - Get nearby airports by coordinates
- `/flights/searchFlights` - Search flights (v1)
- `/api/v2/flights/searchFlights` - Search flights (v2)
- `/api/v2/flights/searchFlightsComplete` - Complete flight search
- `/flights/getFlightDetails` - Get detailed flight information
- `/flights/getPriceCalendar` - Get price calendar

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd google_flights
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## Usage

### Searching for Flights

1. **Select Trip Type**
   - Choose between "Round Trip" or "One Way"

2. **Enter Airports**
   - Type in the departure city/airport in the "From" field
   - Type in the destination city/airport in the "To" field
   - Use the swap button to quickly switch airports

3. **Select Dates**
   - Choose departure date (required)
   - Choose return date (for round trips)

4. **Configure Passengers**
   - Select number of adults, children, and infants
   - Choose cabin class

5. **Search Flights**
   - Click "Search Flights" to find available flights

### Viewing Results

The application will display:
- **Flight Cards** with airline, times, duration, and price
- **Filtering Options** for price range, stops, and airlines
- **Sorting Options** by price, duration, departure time, etc.
- **Loading States** while fetching data
- **Error Messages** if something goes wrong

## Project Structure

```
src/
├── apicalls/
│   ├── apiConfig.js      # API configuration
│   └── flightApi.js      # Flight API functions
├── components/
│   ├── AirportSearch.jsx # Airport search component
│   ├── FlightResults.jsx # Flight results display
│   ├── FlightSearchForm.jsx # Main search form
│   ├── Layout.jsx        # App layout
│   └── ...               # Other components
├── hooks/
│   └── useFlightSearch.js # Custom hooks for API calls
├── pages/
│   ├── Home.jsx          # Main page
│   └── NotFound.jsx      # 404 page
└── utils/
    └── debounce.js       # Debounce utility
```

## Technologies Used

- **React 19** - UI framework
- **Material-UI (MUI)** - Component library
- **React Query** - Data fetching and caching
- **React Router** - Navigation
- **Axios** - HTTP client
- **Date-fns** - Date manipulation
- **Vite** - Build tool

## API Configuration

The application is configured to use the Sky Scrapper API with the following settings:
- **Base URL**: `https://sky-scrapper.p.rapidapi.com/api/v1`
- **API Key**: Configured in `src/apicalls/apiConfig.js`
- **Headers**: RapidAPI headers for authentication

## Error Handling

The application includes comprehensive error handling:
- **Network Errors** - Displayed to users with retry options
- **Validation Errors** - Form validation with helpful messages
- **API Errors** - Graceful degradation when APIs fail
- **Loading States** - Clear feedback during data fetching

## Performance Features

- **Debounced Search** - Reduces API calls during typing
- **React Query Caching** - Efficient data caching and background updates
- **Lazy Loading** - Components load only when needed
- **Optimized Re-renders** - Minimal unnecessary re-renders

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.
