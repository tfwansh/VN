# VayuNetra - Air Quality Monitoring System

## Overview

VayuNetra is a comprehensive web application for real-time air quality monitoring, providing both citizen and administrative interfaces. The system offers live AQI data, forecasting, historical trends, weather information, and hazard tracking. Built as a full-stack application with React frontend and Express backend, it features dual-mode architecture serving different user types with tailored experiences.

## Recent Changes (August 2025)

### Documentation and Deployment Setup
- **Comprehensive README**: Added complete documentation covering installation, deployment, API endpoints, UI guide, and development workflow
- **Deployment Guide**: Created detailed DEPLOYMENT.md with platform-specific instructions for Replit, Vercel, Railway, Heroku, and Docker
- **Contributing Guidelines**: Added CONTRIBUTING.md with development guidelines, code style, and contribution process
- **Docker Configuration**: Added Dockerfile and docker-compose.yml for containerized deployment
- **Environment Setup**: Created .env.example with all configuration options
- **License**: Added MIT license for open-source distribution

### Production Readiness
- Docker containerization with multi-stage builds
- Environment variable configuration
- Production deployment scripts
- Health check endpoints
- Database migration setup
- Security configuration guidelines

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives for consistent, accessible interface
- **Styling**: Tailwind CSS with custom design system including AQI-specific color schemes and dark mode support
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Layout Structure**: Dual-mode architecture with separate citizen and admin layouts, shared component library

### Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful endpoints organized by resource type (districts, AQI data, weather, hazards, advisories, alerts)
- **Data Layer**: Abstracted storage interface allowing for pluggable storage implementations (currently in-memory with mock data)
- **Development Setup**: Vite integration for hot module replacement and seamless full-stack development

### Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL with Neon Database
- **Schema**: Normalized relational structure with tables for districts, AQI data, weather, hazards, advisories, and alerts
- **Data Types**: JSON fields for coordinates, decimal precision for measurements, timestamp tracking
- **Relationships**: Foreign key constraints linking districts to their associated data points

### Component Architecture
- **Layout System**: Role-based layouts (CitizenLayout, AdminLayout) with consistent navigation patterns
- **Reusable Components**: Modular UI components (AQI cards, charts, maps, legends) designed for cross-mode usage
- **Data Visualization**: Custom chart components for forecasting and historical data display
- **Responsive Design**: Mobile-first approach with adaptive layouts for different screen sizes

### Development Workflow
- **Build Process**: Separate build targets for client and server with production optimization
- **Type Safety**: Shared TypeScript schemas between frontend and backend via shared directory
- **Development Server**: Concurrent client and server development with proxy configuration
- **Asset Management**: Static asset handling with Vite's asset pipeline

## External Dependencies

### Database Services
- **Neon Database**: PostgreSQL-compatible serverless database for production data storage
- **Drizzle Kit**: Database migration and schema management tool

### UI Framework Dependencies
- **Radix UI**: Comprehensive set of low-level UI primitives for accessible component foundation
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Icon library providing consistent iconography across the application

### Development Tools
- **Vite**: Modern build tool with fast HMR and optimized production builds
- **TypeScript**: Type system providing development-time safety and enhanced IDE support
- **PostCSS**: CSS processing pipeline with Tailwind CSS integration

### Frontend Libraries
- **TanStack Query**: Powerful data synchronization library for server state management
- **React Hook Form**: Form handling with validation support
- **Date-fns**: Utility library for date manipulation and formatting
- **Class Variance Authority**: Utility for creating variant-based component APIs

### Optional Future Integrations
- **Firebase Cloud Messaging**: Push notification service for emergency alerts
- **Speech Recognition APIs**: Voice assistant functionality for natural language queries
- **Map Tile Services**: External tile providers for heatmap overlays and geographic visualization
- **Weather APIs**: Third-party weather data integration for enhanced meteorological information