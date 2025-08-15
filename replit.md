# CVFlo Web Application

## Overview

CVFlo is a modern web application for creating professional CVs and resumes. The application allows users to build, customize, and export their CVs using various templates. It features a full-stack architecture with a React frontend, Express backend, and PostgreSQL database integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Build Tool**: Vite for fast development and optimized production builds
- **Styling**: Tailwind CSS with custom design system and dark mode support
- **UI Components**: Custom component library built on Radix UI primitives with shadcn/ui styling
- **State Management**: Zustand stores for client-side state (auth, theme, CV editing)
- **Data Fetching**: TanStack Query (React Query) for server state management and caching
- **Routing**: React Router for client-side navigation with protected routes
- **Forms**: React Hook Form with Zod validation for robust form handling
- **Animations**: Framer Motion for smooth UI transitions and interactions
- **Internationalization**: i18next with browser language detection and RTL support

### Backend Architecture  
- **Framework**: Express.js with TypeScript for the REST API server
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and database schema versioning
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple
- **Development**: Hot module reloading with Vite integration in development mode
- **Production**: Compiled bundle serving static assets and API routes

### Data Storage
- **Primary Database**: PostgreSQL via Neon serverless for scalable cloud hosting
- **ORM**: Drizzle ORM providing type-safe database queries and schema management
- **Schema**: Centralized schema definitions in shared folder for frontend/backend consistency
- **Migrations**: Automated database migrations with Drizzle Kit
- **Local Development**: In-memory storage fallback for development without database

### Authentication & Authorization
- **Session Management**: Server-side sessions with secure cookie storage
- **User Management**: Registration, login, logout, and profile management
- **Route Protection**: Client-side protected routes with automatic redirects
- **State Persistence**: Authentication state persisted across browser sessions

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting for production
- **Drizzle ORM**: Type-safe database operations and schema management

### Development Tools
- **Vite**: Build tool and development server with HMR
- **TypeScript**: Type checking and enhanced developer experience  
- **ESBuild**: Fast JavaScript/TypeScript bundling for production

### UI & Styling
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Radix UI**: Accessible component primitives for complex UI patterns
- **Lucide React**: Icon library with consistent design language
- **Framer Motion**: Animation library for smooth user interactions

### Form & Validation
- **React Hook Form**: Performant form management with minimal re-renders
- **Zod**: Schema validation for forms and API data
- **Hookform Resolvers**: Integration layer between React Hook Form and Zod

### Data Management
- **TanStack Query**: Server state management with intelligent caching
- **Zustand**: Lightweight state management for client-side application state
- **React Hot Toast**: User-friendly toast notifications

### Internationalization
- **i18next**: Internationalization framework with React integration
- **Language Detection**: Automatic browser language detection
- **RTL Support**: Right-to-left text direction for Arabic language support

### Development Environment
- **Replit Integration**: Development banner and runtime error overlay
- **Cartographer**: Replit-specific development tooling integration