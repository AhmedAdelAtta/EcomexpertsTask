# Security Bundle Builder

A responsive, data-driven security bundle builder developed for the EcomExperts frontend technical assessment.

The application enables users to customize a security system through a four-step configuration experience, review their selections in real time, calculate bundle pricing and savings, and save their configuration for later.

The project also includes the optional backend API requirement, implemented using Node.js and Express.

## Screenshots

### Desktop

![Desktop bundle builder](docs/screenshots/desktop-1.jpeg)

### Alternative Desktop Layout

![Alternative desktop layout](docs/screenshots/desktop-2.jpeg)

### Mobile

![Mobile bundle builder](docs/screenshots/mobile.jpeg)

## Features

- Four-step accordion-based configuration experience.
- Data-driven product catalogue, configuration steps and bundle settings.
- Independent quantity management for individual product variants.
- Active variant selection with variant-specific quantity controls.
- Selected-product indicators based on all selected variants.
- Distinct product counts for each configuration step.
- Real-time synchronization between the product builder and review panel.
- Separate review entries for selected product variants.
- Dynamic pricing, discounts, shipping, recurring charges and bundle savings.
- Optional subscription selection.
- Quantity constraints for required products.
- Explicit save and restore functionality using LocalStorage.
- Responsive desktop, tablet and mobile layouts.
- Keyboard-accessible controls and reduced-motion support.
- Express REST API with asynchronous catalogue loading.
- Local JSON fallback when the API is unavailable.
- Automated frontend unit tests, integration tests and backend HTTP tests.

## Technology Stack

### Frontend

- React
- JavaScript and JSX
- Vite
- CSS Modules
- React Context and useReducer
- LocalStorage

### Backend

- Node.js
- Express
- JSON-based data source

### Testing and Development

- Vitest
- React Testing Library
- Testing Library User Event
- jsdom
- V8 coverage
- Node.js test runner
- Supertest
- Oxlint
- Prettier
- GitHub Actions

## Getting Started

### Prerequisites

- Node.js 24 LTS
- npm
- Git

### Installation

Clone the repository and install the dependencies:

```bash
gh repo clone AhmedAdelAtta/EcomexpertsTask
cd ecomexperts-bundle-builder-js
npm ci
```

### Run the Full Application

```bash
npm run dev:full
```

This starts the Vite development server and Express API concurrently.

Open the frontend URL displayed in the terminal.

The API runs at:

```text
http://localhost:3001
```

### Run the Frontend Independently

```bash
npm run dev
```

The frontend can operate independently using its bundled JSON catalogue when the API is unavailable.

### Run the Backend Independently

```bash
npm run dev:server
```

### Production Build

```bash
npm run build
npm start
```

Open:

```text
http://localhost:3001
```

Express serves both the compiled React application and the REST API from the same origin.

## Available Scripts

| Command               | Description                            |
| --------------------- | -------------------------------------- |
| npm run dev           | Start the frontend development server  |
| npm run dev:server    | Start the Express API in watch mode    |
| npm run dev:full      | Start frontend and backend together    |
| npm run build         | Generate the production frontend build |
| npm start             | Start the production Express server    |
| npm run preview       | Preview the Vite production build      |
| npm test              | Run frontend automated tests           |
| npm run test:watch    | Run frontend tests in watch mode       |
| npm run test:api      | Run backend HTTP tests                 |
| npm run test:all      | Run frontend and backend tests         |
| npm run test:coverage | Generate frontend coverage reports     |
| npm run lint          | Run Oxlint                             |
| npm run format        | Format project files with Prettier     |
| npm run format:check  | Check code formatting                  |

## Project Architecture

```text
server/
  app.js
  index.js
  bundleData.js
  tests/

src/
  assets/
  components/
    builder/
    common/
    review/
  context/
  data/
  hooks/
  services/
  test/
  utils/
```

### Component Architecture

The interface is divided into two main feature areas: the bundle builder and the live review panel.

Reusable components such as quantity steppers, variant selectors, buttons, icons and price displays are shared between feature components.

CSS Modules provide locally scoped component styles, while shared design tokens maintain consistency across typography, spacing, colors and responsive layouts.

### State Management

React Context and useReducer provide a centralized state model for the bundle configuration.

The state stores product quantities by product and variant ID, active variant selections, and the currently expanded configuration step.

Both the builder and review panel consume the same state, allowing changes made in either area to remain synchronized.

Derived values, including selected-product counts, review groups, totals and savings, are calculated using selectors rather than duplicated in application state.

### Data Architecture

The catalogue is defined through four JSON files:

| File                | Responsibility                                                  |
| ------------------- | --------------------------------------------------------------- |
| products.json       | Product information, variants, pricing and quantity constraints |
| steps.json          | Configuration step definitions                                  |
| initialBundle.json  | Initial seeded configuration                                    |
| bundleSettings.json | Shipping, currency, guarantee and bundle settings               |

The Express API reads these same files.

During application initialization, the frontend requests the catalogue from the API, validates the response and initializes the shared data module before rendering the bundle provider.

If the API is unavailable or the response fails validation, the application falls back to its bundled JSON data.

This approach avoids maintaining separate frontend and backend catalogues.

## REST API

### GET /api/health

Returns the server health status.

Example response:

```json
{
  "status": "ok"
}
```

### GET /api/bundle

Returns the complete bundle catalogue and configuration.

Response structure:

```json
{
  "version": 1,
  "products": [],
  "steps": [],
  "initialBundle": {},
  "settings": {}
}
```

The arrays and objects above are abbreviated for documentation purposes.

The endpoint returns the actual products, variants, configuration steps, initial selections and bundle settings.

The API is read-only. Checkout processing, authentication and server-side customer accounts are outside the assessment scope.

## Pricing and Calculations

All monetary values are represented internally as integer cents to avoid floating-point rounding errors.

The pricing engine calculates:

- Product and variant-specific unit prices.
- Line totals based on quantity.
- Original prices and discounts.
- One-time product charges.
- Recurring subscription charges.
- Shipping charges.
- Grand total and bundle savings.

The initial seeded configuration produces:

| Value                  |      Amount |
| ---------------------- | ----------: |
| Original total         |     $266.78 |
| Checkout total         |     $209.87 |
| Bundle savings         |      $56.91 |
| Recurring subscription | $9.99/month |

The checkout total includes the first subscription payment according to the bundle settings.

The catalogue uses illustrative product prices. Calculations are derived consistently from those values rather than hardcoded to reproduce the totals displayed in the supplied Figma references.

Financing information is illustrative and does not represent an implemented financing service.

## Save and Restore

The Save my system for later action stores a versioned configuration snapshot in LocalStorage.

The saved configuration includes:

- Product and variant quantities.
- Active variant selections.
- Subscription selection.
- Sensor and accessory selections.
- Currently expanded accordion step.

Saved data is validated against the current catalogue before restoration.

Invalid product references are ignored, quantity constraints are enforced, and malformed or incompatible storage data falls back to the default configuration.

Saving is explicit rather than automatic. Changes made after the most recent save are not persisted unless the user saves again.

Persistence is specific to the browser and website origin. Cross-device synchronization is outside the assessment scope.

## Responsive Design

The primary desktop layout follows the supplied two-column Figma reference.

The alternative desktop reference informs an additional responsive layout with vertically arranged camera cards and a wider review section.

The application also adapts to tablet and mobile screen sizes using CSS Grid, Flexbox and responsive media queries.

Where expanded accordion states or intermediate viewport designs were not explicitly provided, additional layouts were designed to remain consistent with the supplied visual language.

Mobile quantity controls are intentionally larger to improve touch usability.

## Testing

Run the complete frontend and backend test suite:

```bash
npm run test:all
```

Generate the frontend coverage report:

```bash
npm run test:coverage
```

The suite covers:

- Pricing calculations and currency formatting.
- State reducer behavior and immutability.
- Independent variant quantities.
- Distinct selected-product counts.
- Catalogue integrity and image references.
- LocalStorage saving, restoration and invalid-data recovery.
- Bidirectional builder and review synchronization.
- Accordion navigation.
- Subscription selection.
- Checkout placeholder behavior.
- API response validation and fallback.
- Remote catalogue initialization.
- Backend HTTP endpoint behavior.

The HTML frontend coverage report is generated in the coverage directory.

## Design Decisions and Tradeoffs

### React Context Instead of an External State Library

The application's state requirements are sufficiently contained for React Context and useReducer. An additional state-management dependency would introduce unnecessary complexity for this assessment.

### CSS Modules Instead of a UI Framework

CSS Modules provide precise styling control for reproducing the Figma design without adapting predefined component-library styles.

### Integer-Based Pricing

Monetary calculations use integer cents to maintain consistent and predictable results.

### Derived State

Review entries, product counters and totals are derived from the current configuration, avoiding duplicated state and synchronization errors.

### Shared JSON Data Source

The frontend fallback and backend API use the same catalogue files. This provides a lightweight API implementation without introducing database infrastructure.

### API Initialization Before Rendering

Catalogue loading occurs before the bundle provider is mounted. This ensures saved configurations and pricing calculations are evaluated against the active catalogue.

The catalogue remains stable throughout an active shopping session.

### Explicit Persistence

Configuration changes are saved only when the user selects Save my system for later, following the requested save-and-return workflow.

### Prototype Boundaries

Checkout is represented by a placeholder confirmation. No actual payments, financing applications, customer authentication or order processing are performed.

The application focuses on the requested bundle configuration experience and the optional catalogue API.

## Continuous Integration

GitHub Actions runs formatting checks, linting, frontend tests, backend tests and the production build on repository changes.

## Acknowledgements

The interface is based on the Figma design and product assets supplied for the EcomExperts technical assessment.

Product names, branding and third-party assets remain the property of their respective owners.

This project is an assessment prototype and is not an official Wyze commerce application.
