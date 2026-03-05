# Documentation for `src/app/auth/page.tsx`

## Overview
The Authentication Portal.

## Role
Serves as the unified login and registration page for all users.

## Key Features
- **Dual Roles**: Users can toggle between "Brand" (client) and "Writer" (creator) modes, which may dynamically adjust the UI theme.
- **Authentication Flow**: Integrates with the backend (Supabase) to handle secure user sign-in and sign-up.

## Routing
- **URL Path**: `/auth`
- **Previous Step**: Usually arrived at from the landing page (`/`), `/pricing`, or a protected route redirect.
- **Next Step**: 
  - Brands are redirected to `/dashboard/brand`.
  - Writers are redirected to the marketplace `/briefs`.
