# VayuNetra - Air Quality Monitoring System

<div align="center">
  <img src="https://via.placeholder.com/150x150/3B82F6/FFFFFF?text=VN" alt="VayuNetra Logo" width="150">
  
  **Real-time Air Quality Monitoring for Citizens and Administrators**
  
  [![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)
  [![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
  [![React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)
</div>

## 🌟 Overview

VayuNetra is a comprehensive web application for real-time air quality monitoring, providing both citizen and administrative interfaces. The system offers live AQI data, forecasting, historical trends, weather information, and hazard tracking with a dual-mode architecture serving different user types with tailored experiences.

### ✨ Key Features

- **Dual Mode Interface**: Separate citizen and admin experiences
- **Real-time AQI Monitoring**: Live air quality data with color-coded visualization
- **Interactive Maps**: Heatmap overlays and hazard pin visualization
- **Health Advisories**: Personalized recommendations based on AQI levels
- **Emergency Alert System**: Admin-controlled emergency notifications
- **Data Analytics**: Model performance metrics and drift monitoring
- **Data Export**: Flexible CSV/JSON export functionality
- **Dark Mode Support**: Complete light/dark theme toggle
- **Mobile Responsive**: Optimized for all device sizes

## 🏗️ Architecture

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **UI Library**: Shadcn/ui components with Radix UI primitives
- **Styling**: Tailwind CSS with custom AQI color schemes
- **State Management**: TanStack Query for server state
- **Routing**: Wouter for lightweight client-side routing

### Backend
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM (Neon Database ready)
- **API Design**: RESTful endpoints with proper error handling
- **Data Storage**: Pluggable storage interface (currently in-memory)

### Development Tools
- **Package Manager**: npm
- **Type Safety**: Shared TypeScript schemas
- **Development Server**: Concurrent client/server with HMR

## 🚀 Quick Start

### Prerequisites

- Node.js 18 or higher
- npm or yarn package manager
- PostgreSQL database (optional - uses in-memory storage by default)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd vayunetra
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
   ```
   http://localhost:5000
   ```

The application will be running with both frontend and backend served on the same port.

## 📦 Deployment

### Deploy on Replit

1. **Fork this Repl** or import the repository
2. **Set up environment variables** (if using external database):
   ```bash
   DATABASE_URL=your_postgresql_connection_string
   ```
3. **Run the application**:
   ```bash
   npm run dev
   ```
4. **Deploy using Replit Deployments**:
   - Click the "Deploy" button in your Repl
   - Choose your deployment settings
   - Your app will be available at `https://your-repl-name.replit.app`

### Deploy on Vercel

1. **Connect your GitHub repository** to Vercel
2. **Configure build settings**:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
3. **Set environment variables** in Vercel dashboard
4. **Deploy**: Vercel will automatically deploy on push to main branch

### Deploy on Railway

1. **Connect your repository** to Railway
2. **Add environment variables**:
   ```
   DATABASE_URL=postgresql://...
   PORT=5000
   ```
3. **Deploy**: Railway will automatically detect and deploy your Node.js app

### Deploy on Heroku

1. **Create a new Heroku app**:
   ```bash
   heroku create your-app-name
   ```

2. **Add PostgreSQL addon** (optional):
   ```bash
   heroku addons:create heroku-postgresql:mini
   ```

3. **Configure environment variables**:
   ```bash
   heroku config:set NODE_ENV=production
   ```

4. **Deploy**:
   ```bash
   git push heroku main
   ```

### Docker Deployment

1. **Build the Docker image**:
   ```bash
   docker build -t vayunetra .
   ```

2. **Run the container**:
   ```bash
   docker run -p 5000:5000 -e DATABASE_URL=your_db_url vayunetra
   ```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/vayunetra

# Server Configuration
PORT=5000
NODE_ENV=development

# External API Keys (optional)
WEATHER_API_KEY=your_weather_api_key
MAPS_API_KEY=your_maps_api_key
```

### Database Setup

If using PostgreSQL:

1. **Run migrations**:
   ```bash
   npm run db:push
   ```

2. **Generate database client**:
   ```bash
   npm run db:generate
   ```

## 📊 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### Districts
- `GET /districts` - Get all districts
- `GET /districts/:id` - Get specific district

#### AQI Data
- `GET /aqi/live/:districtId` - Get current AQI data
- `GET /aqi/forecast/:districtId` - Get 72-hour forecast
- `GET /aqi/history/:districtId` - Get 7-day historical data

#### Weather
- `GET /weather/:districtId` - Get current weather data

#### Hazards
- `GET /hazards` - Get active hazards

#### Alerts
- `GET /alerts?districtId=:id` - Get alerts (optional district filter)
- `POST /alerts` - Create new alert
- `POST /emergency/:districtId` - Trigger emergency alert

#### Data Export
- `POST /export` - Export data as CSV/JSON

### Example API Response

```json
{
  "id": "DL001",
  "name": "New Delhi",
  "state": "Delhi",
  "coordinates": { "lat": 28.6139, "lng": 77.2090 },
  "aqi": 253,
  "category": "Unhealthy",
  "dominantPollutant": "PM2.5",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

## 🎨 User Interface Guide

### Citizen Mode

1. **Home Dashboard**
   - Current AQI card with color coding
   - Health advisory panel
   - Weather statistics grid
   - Pollutant breakdown charts
   - 72-hour forecast visualization

2. **Interactive Map**
   - District pins with real-time AQI values
   - Hazard indicators (fire, industry, flood, crop burning)
   - Filter controls for different data layers

3. **Notifications**
   - Real-time air quality alerts
   - Health recommendations
   - Trend updates and weekly reports

4. **Profile Settings**
   - Health profile configuration
   - Notification preferences
   - Location settings

### Admin Mode

1. **Dashboard**
   - System-wide statistics
   - Real-time map with admin controls
   - Recent alerts overview

2. **District Monitoring**
   - Sortable table of all districts
   - AQI trends and risk levels
   - Quick action buttons for alerts

3. **Alert Control**
   - Emergency alert trigger system
   - Custom message composition
   - Alert history and delivery status

4. **Analytics**
   - Model performance metrics (MAE, RMSE, R²)
   - Feature importance analysis (SHAP)
   - Model drift monitoring

5. **Data Export**
   - Multi-district selection
   - Date range filtering
   - Multiple format support (CSV, JSON, Excel, PDF)

## 🔒 Security Considerations

- **Environment Variables**: Never commit sensitive data to version control
- **API Rate Limiting**: Implement rate limiting for production deployments
- **Input Validation**: All API endpoints validate input using Zod schemas
- **CORS Configuration**: Configure CORS for your specific domain in production

## 🧪 Testing

### Run Tests
```bash
npm test
```

### Run Linting
```bash
npm run lint
```

### Type Checking
```bash
npm run type-check
```

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run db:push` - Push database schema
- `npm run db:generate` - Generate database client
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler

### Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components (citizen/admin)
│   │   ├── lib/            # Utilities and API functions
│   │   └── hooks/          # Custom React hooks
├── server/                 # Backend Express application
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API route definitions
│   ├── storage.ts         # Data storage interface
│   └── vite.ts           # Vite integration
├── shared/                 # Shared TypeScript schemas
│   └── schema.ts          # Database and API type definitions
└── components.json         # Shadcn/ui configuration
```

### Adding New Features

1. **Define data schema** in `shared/schema.ts`
2. **Update storage interface** in `server/storage.ts`
3. **Add API routes** in `server/routes.ts`
4. **Create React hooks** in `client/src/lib/api.ts`
5. **Build UI components** in `client/src/components/`
6. **Add pages** in `client/src/pages/`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check this README and inline code comments
- **Issues**: Report bugs via GitHub Issues
- **Discussions**: Join community discussions in GitHub Discussions

## 🗺️ Roadmap

- [ ] Real-time WebSocket updates
- [ ] Push notifications (Firebase FCM)
- [ ] Voice assistant integration
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Station management interface
- [ ] Predictive modeling improvements

---

<div align="center">
  <strong>Built with ❤️ for cleaner air and healthier communities</strong>
</div>