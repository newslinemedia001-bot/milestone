# Overview

This is a full-stack web application for Milestone Institute Radio, featuring a live radio streaming platform with content management capabilities. The application serves as both a public-facing radio website and an administrative portal for managing news articles and content. It combines a React frontend with Express.js backend, using Firebase for authentication and data storage, Cloudinary for image management, and integrates with Asura Hosting for live radio streaming.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with a simple two-page structure (Home and Admin)
- **UI Components**: Radix UI primitives with shadcn/ui design system and Tailwind CSS for styling
- **State Management**: TanStack Query for server state management and Firebase hooks for authentication
- **Component Structure**: Modular component architecture with separation between UI components, pages, and business logic

## Backend Architecture
- **Server**: Express.js with TypeScript running on Node.js
- **Database ORM**: Drizzle ORM configured for PostgreSQL with schema-first approach
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development and prepared for database integration
- **Build System**: ESBuild for production builds with platform-specific optimizations

## Authentication System
- **Provider**: Firebase Authentication with email/password authentication
- **Authorization**: Role-based access control using Firebase security rules
- **Admin Access**: Hardcoded admin email in Firestore security rules for content management

## Data Storage Solutions
- **Primary Database**: PostgreSQL (configured via Drizzle) for structured data
- **Document Store**: Firebase Firestore for articles and content management
- **File Storage**: Cloudinary for image uploads with unsigned upload presets
- **Session Management**: Express sessions with PostgreSQL store (connect-pg-simple)

## Content Management
- **Rich Text Editor**: Custom implementation with HTML formatting capabilities
- **Image Handling**: Direct Cloudinary integration with folder organization for articles
- **Article System**: Full CRUD operations with categorization (education, events, community, achievements)
- **Publishing Workflow**: Draft and published states with real-time updates

# External Dependencies

## Core Services
- **Neon Database**: PostgreSQL hosting for production database (via @neondatabase/serverless)
- **Firebase**: Authentication, Firestore database, and analytics services
- **Cloudinary**: Image upload and management (cloud name: dsrj21orp, upload preset: milestone_unsigned)
- **Asura Hosting**: Live radio streaming integration (iframe embed from a4.asurahosting.com)

## Development Tools
- **Replit Integration**: Development environment with cartographer and dev banner plugins
- **Vite**: Frontend build tool with React plugin and development server
- **TypeScript**: Type safety across the entire application stack

## UI and Styling
- **Tailwind CSS**: Utility-first CSS framework with custom color scheme
- **Radix UI**: Accessible component primitives for complex UI elements
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Inter font family for typography

## Additional Libraries
- **Date-fns**: Date manipulation and formatting utilities
- **Zod**: Runtime type validation integrated with Drizzle ORM
- **Class Variance Authority**: Type-safe component variant management
- **React Hook Form**: Form state management with validation