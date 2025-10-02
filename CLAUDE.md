# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 14 application showcasing a landing page for "nano-banana", an AI-powered image editing tool. The project uses the App Router and is built with TypeScript, React 18, and Tailwind CSS v4.

## Technology Stack

- **Framework**: Next.js 14.2.16 (App Router)
- **UI Library**: React 18 with TypeScript
- **Styling**: Tailwind CSS v4 with PostCSS
- **Component Library**: Radix UI primitives + shadcn/ui components
- **Fonts**: Geist Sans and Geist Mono
- **Icons**: Lucide React
- **Analytics**: Vercel Analytics
- **Package Manager**: pnpm

## Development Commands

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linter
pnpm lint
```

## Architecture

### Directory Structure

- `app/` - Next.js App Router pages and layouts
  - `layout.tsx` - Root layout with Geist fonts and analytics
  - `page.tsx` - Home page assembling landing page sections
  - `globals.css` - Global styles and Tailwind configuration
- `components/` - React components
  - `ui/` - shadcn/ui components (50+ components from Radix UI)
  - Landing page sections: `header.tsx`, `hero.tsx`, `editor-section.tsx`, `features.tsx`, `showcase.tsx`, `testimonials.tsx`, `faq.tsx`, `footer.tsx`
  - `theme-provider.tsx` - Theme context provider
  - `banana-decoration.tsx` - Decorative component
- `hooks/` - Custom React hooks
  - `use-mobile.ts` - Mobile viewport detection
  - `use-toast.ts` - Toast notification hook
- `lib/` - Utility functions
  - `utils.ts` - Contains `cn()` helper for merging Tailwind classes
- `styles/` - Additional stylesheets (currently contains `globals.css` duplicate)
- `public/` - Static assets

### Path Aliases

Configured in `tsconfig.json` and `components.json`:
- `@/*` - Root directory
- `@/components` - Components directory
- `@/lib` - Lib directory
- `@/hooks` - Hooks directory
- `@/components/ui` - UI components

### shadcn/ui Configuration

The project uses shadcn/ui with:
- Style: "new-york"
- RSC (React Server Components): enabled
- Base color: neutral
- CSS variables: enabled
- Icon library: lucide

### Component Pattern

Landing page follows a section-based component structure:
1. Each section is a self-contained component in `components/`
2. Sections are imported and rendered in order in `app/page.tsx`
3. The page structure: Header → Hero → EditorSection → Features → Showcase → Testimonials → FAQ → Footer

### Key Features

- **EditorSection**: Main interactive component with image upload and prompt input functionality
- **Client Components**: Components using interactivity (like `editor-section.tsx`) use `"use client"` directive
- **Theme Support**: Uses `next-themes` for dark/light mode (configured via `theme-provider.tsx`)

## Build Configuration Notes

- ESLint checks are ignored during builds (`ignoreDuringBuilds: true`)
- TypeScript errors are ignored during builds (`ignoreBuildErrors: true`)
- Images are unoptimized (for static hosting compatibility)

## Styling Conventions

- Uses `cn()` utility from `lib/utils.ts` to merge Tailwind classes with class-variance-authority
- Tailwind v4 with CSS variables for theming
- Component styles follow shadcn/ui patterns with variant-based styling
