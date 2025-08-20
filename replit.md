# Replit Configuration for EletronLima Website

## Overview

This is a full-stack website for EletronLima, a Brazilian solar energy and specialized welding company. The project features a modern React frontend with TypeScript, Express backend, and PostgreSQL database integration using Drizzle ORM. The website provides business information, service details, quote generation capabilities, and contact forms.

## User Preferences

Preferred communication style: Simple, everyday language in Portuguese.
Project focus: Website only (mobile app removed per user request 07/15/2025)
Communication language: Always respond in Portuguese (updated 07/15/2025)
Project status: Restored to original state with authentication system (01/21/2025)
Landing page: Orçamento page set as homepage, no preloader (08/20/2025)

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **Build Tool**: Vite with custom configuration for development and production

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js with ES modules
- **Storage**: Simplified PostgreSQL storage (authentication removed 01/21/2025)
- **Session Management**: Removed (01/21/2025)

### Database Strategy
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Migrations**: Handled through drizzle-kit
- **Provider**: Neon Database serverless connection
- **Current State**: Simplified schema without user management (01/21/2025), focuses only on quote/budget storage

## Key Components

### Pages Structure
- **Orçamento** (`/` and `/orcamento`): Main quote generation form with PDF export functionality (landing page)
- **Home** (`/home`): Company information page with hero section and services overview  
- **Direitos** (`/direitos`): Copyright and legal information page
- **404 Handler**: Custom not-found page
- **Removed** (01/21/2025): Login, Register, User Profile, and Configuration pages

### UI Components
- Complete shadcn/ui component library integration
- Custom components: Header with hamburger menu navigation
- Responsive design with mobile-first approach
- Brazilian Portuguese localization

### Business Logic
- Quote generation system with material listing
- PDF export functionality for quotes
- Contact form handling (implementation pending)
- Service information display

## Data Flow

### Current Implementation
1. **Frontend** renders static content and forms
2. **Quote System** generates PDF documents client-side
3. **Navigation** handled through Wouter routing
4. **Storage** uses in-memory implementation with defined interfaces

### Database Integration Ready
- Drizzle schema defined for users table
- Database URL configuration in place
- Migration system configured
- Storage interface allows easy transition from memory to database

## External Dependencies

### Core Dependencies
- **React Ecosystem**: React, React DOM, TypeScript
- **Styling**: Tailwind CSS, Radix UI primitives, class-variance-authority
- **Database**: Drizzle ORM, Neon Database serverless driver
- **Validation**: Zod with Drizzle integration
- **Utilities**: date-fns, clsx, nanoid

### Development Tools
- **Build**: Vite, esbuild for production builds
- **Development**: tsx for TypeScript execution
- **Database**: drizzle-kit for migrations and schema management

### UI Enhancement
- Complete Radix UI component suite
- Embla Carousel for potential future use
- Lucide React for icons

## Deployment Strategy

### Build Process
1. **Frontend**: Vite builds React app to `dist/public`
2. **Backend**: esbuild bundles Express server to `dist/index.js`
3. **Assets**: Static files served from build directory

### Environment Configuration
- **Development**: Hot reload with Vite middleware integration
- **Production**: Static file serving with Express
- **Database**: Environment variable for DATABASE_URL
- **Replit Integration**: Custom plugins for development environment

### Scaling Considerations
- Stateless backend design allows horizontal scaling
- Database connections through Neon serverless for automatic scaling
- CDN-ready static asset structure
- Session storage ready for PostgreSQL backend

### Deployment Commands
- `npm run dev`: Development server with hot reload
- `npm run build`: Production build
- `npm run start`: Production server
- `npm run db:push`: Database schema synchronization

The application is architected for easy transition from development to production, with database integration ready to activate when needed. The modular design allows for feature expansion while maintaining clean separation of concerns.