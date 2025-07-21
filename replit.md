# Ticket Management System

## Overview

This is a full-stack web application for managing design tickets, built with a modern tech stack including Express.js backend, React frontend, PostgreSQL database with Drizzle ORM, and shadcn/ui components. The application allows users to create, view, filter, and manage design tickets with various properties like priority, status, category, and assignee.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **State Management**: TanStack Query (React Query) for server state
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Validation**: Zod for runtime type checking and API validation
- **Development**: Hot reload with Vite middleware integration
- **Session Management**: Connect-pg-simple for PostgreSQL session storage

### Database Design
- **ORM**: Drizzle ORM with code-first schema approach
- **Tables**: 
  - `tickets` - Main entity for design tickets with fields for title, description, category, priority, status, assignee, and due date
  - `users` - User management with username/password authentication
- **Migrations**: Drizzle Kit for schema migrations stored in `/migrations`

## Key Components

### Data Models
- **Ticket**: Core entity with properties like title, description, category, priority (critical/high/medium/low), status (todo/in-progress/review/complete), optional assignee and due date
- **User**: Basic user model with username and password for authentication

### Frontend Components
- **Dashboard**: Main view with ticket grid/list display, filtering, and search
- **Sidebar**: Navigation and filtering controls with status/priority filters
- **Header**: Search functionality and view mode toggle
- **TicketCard**: Individual ticket display component
- **NewTicketModal**: Form for creating new tickets
- **UI Components**: Full shadcn/ui component library for consistent design

### Backend Routes
- `GET /api/tickets` - Retrieve all tickets
- `GET /api/tickets/:id` - Get specific ticket by ID  
- `POST /api/tickets` - Create new ticket with validation
- Additional CRUD operations for ticket management

## Data Flow

1. **Client Requests**: React components use TanStack Query to fetch data from Express API endpoints
2. **API Processing**: Express routes handle requests, validate input with Zod schemas, and interact with database via Drizzle ORM
3. **Database Operations**: Drizzle ORM provides type-safe database queries to PostgreSQL
4. **Response Flow**: Data flows back through the stack with proper error handling and loading states
5. **State Management**: TanStack Query caches server state and handles optimistic updates

## External Dependencies

### Database
- **Neon Database**: Serverless PostgreSQL provider for cloud database hosting
- **Connection**: Uses `@neondatabase/serverless` adapter for optimal serverless performance

### UI Framework
- **Radix UI**: Headless, accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide Icons**: Modern icon library
- **shadcn/ui**: Pre-built component system with consistent design tokens

### Development Tools
- **TypeScript**: Full type safety across frontend and backend
- **Vite**: Fast build tool with HMR for development
- **ESBuild**: Fast JavaScript bundler for production builds

## Deployment Strategy

### Build Process
- **Frontend**: Vite builds React app to `dist/public` directory
- **Backend**: ESBuild bundles server code to `dist/index.js` with external packages
- **Database**: Drizzle Kit manages schema migrations with `db:push` command

### Environment Configuration
- **Development**: `NODE_ENV=development` with Vite dev server and Express API
- **Production**: `NODE_ENV=production` serving static files and API from single Express server
- **Database**: Requires `DATABASE_URL` environment variable for PostgreSQL connection

### Project Structure
- `/client` - React frontend application
- `/server` - Express backend API
- `/shared` - Shared TypeScript types and schemas
- `/migrations` - Database migration files
- Configuration files in project root for build tools and dependencies

The application follows a monorepo structure with clear separation between client, server, and shared code, enabling efficient development and deployment workflows.