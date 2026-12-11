# Aurelia Residences

A responsive luxury-residential property showcase with an interactive Three.js building, floor and apartment exploration, apartment floor plans, two draggable room tours, and a viewing-request form that opens a prefilled email draft.

All building, room, plan, and garden visuals are generated in the project (Three.js, SVG, and CSS); there are no external image assets or model licenses to track. Typography uses DM Sans and DM Serif Display from Google Fonts.

The virtual-tour section has a rotatable furnished cutaway of the complete selected home and a separate 360-style room mode. Room selectors cover the living room, kitchen/dining, bedrooms, bathroom, and balcony; the 2-bedroom plan offers a flexible study instead of the third bedroom.

## Requirements

- Node.js 20+
- Bun 1.2+ (only if you want to run the optional API)

## Setup

1. Install frontend dependencies:

   ```sh
   npm install
   ```

2. Optional, for the standalone API: install its dependencies:

   ```sh
   cd server
   bun install
   cd ..
   ```

3. Optional: copy `.env.example` to the project root as `.env` to change `NEXT_PUBLIC_BOOKING_EMAIL`. The form works without SMTP credentials. To use the standalone API directly, copy `server/.env.example` to `server/.env` and configure its SMTP settings. Keep `.env` files out of source control and never put passwords in `NEXT_PUBLIC_*` variables.

4. Start the frontend:

   ```sh
   npm run dev
   ```

5. Optional, for the standalone API, start it in another terminal:

   ```sh
   cd server
   bun run dev
   ```

The site runs at `http://localhost:3000`. Submitting the viewing form opens the visitor's default email app with the request filled in; they must review it and press Send. If no email app opens, configure a mail handler and use the form's draft link. The form does not depend on the API or SMTP. The optional API listens on `http://localhost:3001`; its health endpoint reports whether SMTP is configured. When launching it from the VS Code task, the task runs from the `server` directory so Bun loads `server/.env`.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the frontend for production |
| `npm test` | Run API and email-draft tests |
| `cd server && bun run dev` | (Optional) Start the API with watch mode |
| `cd server && bun run start` | (Optional) Start the API |

## Deployment

Deploy the Next.js frontend and configure `NEXT_PUBLIC_BOOKING_EMAIL` at build time. Visitors need a mail app or browser mail handler configured; the form opens a draft and they must press Send. Deploy the Bun API separately only if you need its direct booking endpoint; configure `FRONTEND_ORIGIN` and SMTP values as API runtime secrets, and use `/health` for its health check.

The viewing form defaults to `akyadav901075508@gmail.com`. Do not put SMTP credentials or other secrets in `NEXT_PUBLIC_*` variables.

## public website link : https://aurelia-residences-omega.vercel.app/

