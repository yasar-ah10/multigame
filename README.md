# Gaming Site with Convex & Stripe

This is a premium gaming platform featuring multiple games, powered by **Convex** for the backend database and **Stripe** for payments.

## Tech Stack
- **Frontend**: HTML5, Vanilla CSS3 (Modern, Flexbox/Grid), JavaScript (ES6+).
- **Backend (Database & Functions)**: Convex.
- **Payments**: Stripe.

## Setup Instructions

### Prerequisites
- Node.js (for deploying Convex functions).

### 1. Initialize Convex
Since the local environment did not have Node.js available in the PATH, the Convex project initialization must be done manually if you wish to deploy the backend.

1. Install the Convex CLI globally or in a separate environment:
   ```bash
   npm install -g convex
   ```
2. Login and initialize:
   ```bash
   convex dev
   ```

### 2. Run the Frontend
You can serve the `index.html` file using any static file server, for example:
- **VS Code Live Server** extension.
- Python: `python -m http.server`
- Serve: `npx serve .`

## Features
- **Modern Gaming UI**: Dark mode, glassmorphism, and responsive design.
- **Game Library**: Browse and play multiple games.
- **Premium Access**: Stripe integration to unlock exclusive content.
