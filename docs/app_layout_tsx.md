# Documentation for `src/app/layout.tsx`

## Overview
The global root layout component for the Next.js application.

## Role
This layout wraps every single page in the application, ensuring consistent elements and configurations across all routes.

## Key Features
- **Global Elements**: Renders global components that should always be present, such as:
  - `<CustomCursor />`: The custom interactive mouse pointer.
  - `<SupportChat />`: The floating AI support widget.
- **Font Loading**: Configures and loads the global font (e.g., `Inter`).
- **Styling**: Imports the global stylesheet (`globals.css`).
- **SEO Metadata**: Defines the default title and description for the application.

## Routing
- **URL Path**: Applies to all paths `/*`
