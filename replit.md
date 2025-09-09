# Overview

This is a full-stack Vedic Mathematics teaching application built with React, TypeScript, Express, and PostgreSQL. The application provides an interactive learning platform where users can study three fundamental Vedic Math sutras (techniques) through structured lessons and quizzes. Users can register, login, take quizzes on different mathematical techniques, and track their progress over time.

The application features a modern, responsive UI built with shadcn/ui components and Tailwind CSS, providing an engaging educational experience for learning ancient Indian mathematical methods that make calculations faster and more intuitive.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client uses a **React SPA** with TypeScript, built with Vite for development and bundling. The application follows a component-based architecture using:
- **shadcn/ui** component library for consistent, accessible UI components
- **Tailwind CSS** for utility-first styling with a custom design system
- **Wouter** for lightweight client-side routing
- **React Hook Form** with Zod validation for form handling
- **TanStack Query** for server state management and API calls
- **React Context** for global state (toast notifications, tooltips)

The frontend is organized into logical directories: pages for route components, components for reusable UI elements, lib for utilities, and hooks for custom React hooks.

## Backend Architecture  
The server uses **Express.js** with TypeScript in a RESTful API design. Key architectural decisions:
- **Session-based authentication** using express-session with memory store for user management
- **Modular route handling** with dedicated route registration system
- **Type-safe API** contracts using shared TypeScript interfaces
- **bcryptjs** for secure password hashing
- **Middleware pattern** for request logging, error handling, and authentication

The backend separates concerns with dedicated modules for routes, storage abstraction, and development tooling.

## Data Storage
**PostgreSQL** database with **Drizzle ORM** for type-safe database operations:
- **users** table: stores user credentials and metadata  
- **quiz_scores** table: tracks quiz attempts with detailed scoring and answer history
- **Neon Database** integration for serverless PostgreSQL hosting
- Database schema co-located in shared directory for frontend/backend consistency

The storage layer uses an abstraction interface (IStorage) with in-memory implementation for development, allowing easy swapping of storage backends.

## Authentication & Authorization
**Session-based authentication** with the following security measures:
- Password hashing using bcryptjs with salt rounds
- HTTP-only session cookies with configurable security settings
- Session middleware protecting authenticated routes
- User context maintained throughout the application lifecycle

## Educational Content Structure
The application teaches three Vedic Math sutras with hardcoded educational content:
- **Ekadhikena Purvena** (By one more than the previous one)
- **Nikhilam Navatashcaramam** (All from 9 and the last from 10)  
- **Urdhva-Tiryak** (Vertically and crosswise)

Each sutra includes explanatory content and 2-3 quiz questions with hints and validation.

# External Dependencies

## Core Framework Dependencies
- **React 18** with TypeScript for component-based frontend
- **Express.js** for RESTful API server
- **Vite** for fast development and optimized production builds

## Database & ORM
- **PostgreSQL** as the primary database
- **Drizzle ORM** with Drizzle Kit for schema management and migrations
- **@neondatabase/serverless** for Neon Database integration

## UI & Styling
- **shadcn/ui** component library built on Radix UI primitives
- **Tailwind CSS** for utility-first styling
- **Lucide React** for consistent iconography
- **class-variance-authority** for component variant management

## State Management & Data Fetching
- **TanStack Query** (React Query) for server state management
- **React Hook Form** with **@hookform/resolvers** for form handling
- **Zod** for runtime type validation and schema definitions

## Authentication & Security
- **express-session** for session management
- **memorystore** for session storage
- **bcryptjs** for password hashing
- **connect-pg-simple** for PostgreSQL session store (configured but using memory store)

## Development & Build Tools
- **TypeScript** for type safety across the stack
- **ESBuild** for server-side bundling
- **PostCSS** with Autoprefixer for CSS processing
- **@replit/vite-plugin-runtime-error-modal** for development error handling

## Routing & Navigation
- **Wouter** for lightweight client-side routing
- **Drizzle-zod** for database schema validation integration