# Security Bundle Builder

[![CI](https://github.com/AhmedAdelAtta/EcomexpertsTask/actions/workflows/ci.yml/badge.svg)](https://github.com/AhmedAdelAtta/EcomexpertsTask/actions/workflows/ci.yml)

A responsive, data-driven security bundle builder developed for the EcomExperts frontend technical assessment.

The application allows users to configure a personalized security system through a four-step accordion, manage individual product variants, review selections in real time, calculate pricing and savings, and save their configuration for later.

The implementation also includes the optional backend API using Node.js and Express, with frontend integration, response validation, local data fallback, and automated testing.

## Getting Started

### Prerequisites

- Node.js 24 LTS
- npm
- Git

### Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/AhmedAdelAtta/EcomexpertsTask.git
cd EcomexpertsTask
npm ci
```

### Run the Full Application

```bash
npm run dev:full
```

This starts the Vite frontend and Express backend concurrently.

Open the frontend URL displayed in the terminal.

The backend API runs at `http://localhost:3001`.

No database, environment variables, API keys, or additional configuration are required.

### Run the Frontend Independently

```bash
npm run dev
```

The frontend remains functional using its bundled JSON catalogue when the backend is unavailable.

### Run the Backend Independently

```bash
npm run dev:server
```

### Production Build

```bash
npm run build
npm start
```

Open [http://localhost:3001](http://localhost:3001).

Express serves both the compiled React application and the REST API from the same origin.

## Screenshots

### Desktop Layout

![Desktop security bundle builder](docs/screenshots/desktop-1.jpeg)

### Alternative Desktop Layout

![Alternative desktop security bundle builder](docs/screenshots/desktop-2.jpeg)

### Mobile Layout

<p align="center">
  <img src="docs/screenshots/mobile.jpeg" alt="Mobile security bundle builder" width="390" />
</p>

## Features

### Bundle Configuration

- Four-step accordion-based configuration experience.
- Initial seeded configuration with the camera step expanded.
- Independent quantity management for each product variant.
- Variant-specific quantity controls and product imagery.
- Selected-product indicators based on quantities across all variants.
- Distinct product counts for each configuration step.
- Optional subscription selection.
- Quantity constraints for required products.

### Live Review and Pricing

- Bidirectional synchronization between the builder and review panel.
- Separate review entries for selected product variants.
- Products organized into category-based review groups.
- Dynamic line totals, original prices, discounts, shipping, recurring charges, and bundle savings.
- Checkout placeholder confirmation.

### Persistence and User Experience

- Explicit save and restore functionality using LocalStorage.
- Versioned configuration snapshots and saved-data validation.
- Responsive desktop, tablet, and mobile layouts.
- Keyboard-accessible controls and reduced-motion support.
- Loading states and save confirmation feedback.

### Backend and Engineering Enhancements

- Express REST API serving the complete bundle configuration.
- Asynchronous catalogue initialization.
- API response validation and request timeout.
- Local JSON fallback when the backend is unavailable.
- Automated frontend unit and integration tests.
- Automated backend HTTP tests.
- GitHub Actions continuous integration.

## Technology Stack

| Area                   | Technologies                                         |
| ---------------------- | ---------------------------------------------------- |
| Frontend               | React, JavaScript, JSX, Vite                         |
| Styling                | CSS Modules, CSS Grid, Flexbox, shared design tokens |
| State management       | React Context, useReducer                            |
| Persistence            | LocalStorage                                         |
| Backend                | Node.js, Express                                     |
| Data source            | JSON                                                 |
| Frontend testing       | Vitest, React Testing Library, User Event, jsdom     |
| Backend testing        | Node.js test runner, Supertest                       |
| Coverage               | V8                                                   |
| Code quality           | Oxlint, Prettier                                     |
| Continuous integration | GitHub Actions                                       |

## Available Scripts

| Command                 | Description                            |
| ----------------------- | -------------------------------------- |
| `npm run dev`           | Start the frontend development server  |
| `npm run dev:server`    | Start the Express API in watch mode    |
| `npm run dev:full`      | Start frontend and backend together    |
| `npm run build`         | Generate the production frontend build |
| `npm start`             | Start the production Express server    |
| `npm run preview`       | Preview the Vite production build      |
| `npm test`              | Run frontend automated tests           |
| `npm run test:watch`    | Run frontend tests in watch mode       |
| `npm run test:api`      | Run backend HTTP tests                 |
| `npm run test:all`      | Run frontend and backend tests         |
| `npm run test:coverage` | Generate frontend coverage reports     |
| `npm run lint`          | Run Oxlint                             |
| `npm run format`        | Format project files with Prettier     |
| `npm run format:check`  | Check code formatting                  |

## Project Architecture

```text
.
├── .github/
│   └── workflows/
├── docs/
│   └── screenshots/
├── server/
│   ├── tests/
│   ├── app.js
│   ├── bundleData.js
│   └── index.js
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── builder/
│   │   ├── common/
│   │   └── review/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── services/
│   ├── test/
│   ├── utils/
│   ├── App.jsx
│   ├── App.module.css
│   └── main.jsx
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### Component Architecture

The interface is divided into two primary feature areas: the bundle builder and the live review panel.

The builder manages the four configuration steps, while the review panel presents the selected products, quantities, prices, and order summary.

Shared components such as quantity steppers, variant selectors, buttons, icons, discount badges, and price displays are reused throughout the application.

CSS Modules provide component-level style isolation, while shared design tokens maintain consistent typography, spacing, colors, and responsive behavior.

### State Management

React Context and `useReducer` provide a centralized state model for the bundle configuration.

The state contains:

- Quantities indexed by product and variant ID.
- Active variant selections.
- The currently expanded accordion step.

Both the builder and review panel consume the same state, ensuring that quantity changes remain synchronized regardless of where they originate.

Review items, selected-product counts, category groups, pricing, and savings are derived through selectors rather than stored as duplicated state.

### Application Data Flow

```mermaid
flowchart TD
    A[JSON Catalogue] --> B[Express REST API]
    B --> C[Frontend Data Loader]
    A -->|Local fallback| C
    C --> D[Shared Data Module]
    D --> E[Bundle Provider]
    F[LocalStorage] -->|Restore| E
    E --> G[Reducer and Selectors]
    G --> H[Bundle Builder]
    G --> I[Live Review Panel]
    H -->|User actions| E
    I -->|User actions| E
    I -->|Explicit save| F
```

### Data Architecture

The application uses four JSON configuration files as its primary data source.

| File                  | Responsibility                                                          |
| --------------------- | ----------------------------------------------------------------------- |
| `products.json`       | Product information, variants, prices, images, and quantity constraints |
| `steps.json`          | Accordion step definitions and navigation                               |
| `initialBundle.json`  | Default selections and seeded configuration                             |
| `bundleSettings.json` | Currency, shipping, guarantee, financing, and pricing settings          |

The Express backend and local frontend fallback use the same source files, avoiding separately maintained product catalogues.

During initialization, the frontend requests the catalogue from the API and validates the response before mounting the bundle provider.

This ensures that saved configurations, product selections, and pricing calculations use the active catalogue.

## REST API

The optional backend requirement is implemented using Node.js and Express.

The API is read-only and does not require authentication, a database, or external services.

### GET /api/health

Returns the server health status.

```bash
curl http://localhost:3001/api/health
```

Example response:

```json
{
  "status": "ok"
}
```

### GET /api/bundle

Returns the complete product catalogue and bundle configuration.

```bash
curl http://localhost:3001/api/bundle
```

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

The arrays and objects above are abbreviated for documentation purposes. The actual response contains the complete configuration.

### HTTP Responses

| Status | Description                               |
| ------ | ----------------------------------------- |
| 200    | Successful API response                   |
| 404    | Unknown endpoint or unsupported operation |
| 500    | Unable to load bundle data                |

### Frontend Integration

The frontend consumes the API through a dedicated data-loading service.

During development, Vite proxies `/api` requests to the Express server. In production, Express serves the frontend and API from the same origin.

The application displays a loading skeleton during initialization.

If the API is unavailable, returns invalid data, or exceeds the three-second request timeout, the application falls back to its bundled JSON configuration.

The catalogue remains stable throughout the active shopping session.

## Pricing and Calculations

All monetary values are represented internally as integer cents to avoid floating-point rounding errors in financial calculations.

The pricing engine calculates:

- Product and variant-specific unit prices.
- Quantity-based line totals.
- Original prices and discounts.
- One-time product charges.
- Recurring subscription charges.
- Shipping charges.
- Grand total and bundle savings.

The initial seeded configuration produces the following values:

| Value                  |      Amount |
| ---------------------- | ----------: |
| Original total         |     $266.78 |
| Checkout total         |     $209.87 |
| Bundle savings         |      $56.91 |
| Recurring subscription | $9.99/month |

The checkout total includes the first subscription payment, as defined in the bundle settings.

Product prices are illustrative assessment data. Totals and savings are calculated consistently from the catalogue instead of being hardcoded to reproduce the example values displayed in Figma.

The financing message is illustrative and does not represent an implemented financing service.

## Save and Restore

The **Save my system for later** action stores a versioned configuration snapshot in LocalStorage.

The snapshot includes product and variant quantities, active variant selections, subscription selection, sensor and accessory selections, and the currently expanded accordion step.

When the application is reopened, saved data is validated against the current catalogue before restoration.

The persistence layer handles:

- Unknown product and variant references.
- Invalid or out-of-range quantities.
- Required-product constraints.
- Invalid accordion and variant selections.
- Malformed JSON.
- Unsupported storage versions.
- Unavailable browser storage.

Saving is explicit rather than automatic. Changes made after the most recent save are not persisted unless the user saves again.

Calculated prices and totals are not stored. They are recalculated from the active catalogue when the configuration is restored.

Persistence is specific to the browser and website origin. Cross-device synchronization is outside the assessment scope.

## Responsive Design

The primary desktop layout follows the supplied two-column Figma reference, with the configuration builder on the left and the live review panel on the right.

The alternative desktop reference informs an intermediate layout with vertically arranged camera cards and a wider review section.

Tablet and mobile layouts adapt through CSS Grid, Flexbox, and responsive media queries.

Where expanded accordion states or intermediate viewport designs were not explicitly provided, additional layouts were developed using the same visual language as the supplied references.

Mobile quantity controls are intentionally larger to improve touch usability.

Accessibility considerations include semantic HTML, accessible control labels, accordion state attributes, visible keyboard focus, status announcements, and reduced-motion support.

## Testing

The application includes automated frontend unit tests, frontend integration tests, and backend HTTP tests.

### Run All Tests

```bash
npm run test:all
```

### Frontend Tests

```bash
npm test
```

### Backend API Tests

```bash
npm run test:api
```

### Coverage Report

```bash
npm run test:coverage
```

The coverage report includes statement, branch, function, and line coverage.

The generated HTML report can be opened at `coverage/index.html`.

### Test Coverage Areas

| Area        | Verified behavior                                                                                         |
| ----------- | --------------------------------------------------------------------------------------------------------- |
| Pricing     | Currency formatting, quantity-based pricing, discounts, savings, and recurring charges                    |
| Reducer     | State updates, variant independence, quantity constraints, and immutability                               |
| Selectors   | Product counters, category grouping, review entries, and derived totals                                   |
| Catalogue   | Product IDs, variant IDs, valid prices, and image references                                              |
| Persistence | Saving, restoration, invalid-data recovery, and storage failures                                          |
| Components  | Quantity controls and accessibility attributes                                                            |
| Integration | Builder and review synchronization, accordion navigation, subscription changes, and checkout confirmation |
| API loading | Response validation, remote catalogue initialization, and local fallback                                  |
| Backend     | HTTP responses, catalogue delivery, health checks, and unsupported routes                                 |

## Continuous Integration

GitHub Actions runs automated quality checks on pushes and pull requests targeting the main branch.

The workflow includes:

1. Installing locked dependencies with `npm ci`.
2. Checking formatting with Prettier.
3. Running Oxlint.
4. Running frontend tests and generating coverage.
5. Running backend API tests.
6. Building the production application.

The current workflow status is displayed through the CI badge at the top of this README.

[View GitHub Actions workflow results](https://github.com/AhmedAdelAtta/EcomexpertsTask/actions)

## Design Decisions and Tradeoffs

### React Context Instead of an External State Library

The application's state requirements are sufficiently contained for React Context and `useReducer`.

This provides predictable state updates and shared access across components without introducing unnecessary state-management dependencies.

### CSS Modules Instead of a UI Framework

CSS Modules provide precise styling control for reproducing the supplied Figma design without adapting predefined component-library styles.

Shared design tokens maintain consistency while allowing individual components to remain independently maintainable.

### Integer-Based Pricing and Derived State

Monetary values use integer cents for predictable calculations.

Review entries, selected-product counts, totals, and savings are derived from the current configuration rather than duplicated in application state.

This reduces synchronization issues and prevents inconsistent pricing.

### Independent Product Variants

Quantities are stored separately for each product variant.

Changing the active variant changes the quantity displayed in the product card without modifying other variant quantities.

The selected state of a product card considers all its variants, while the accordion counter represents distinct selected products rather than the total number of units.

### Subscription Selection

The subscription is managed through a dedicated plan selector rather than a quantity stepper in the review panel.

This follows the supplied Figma presentation and reflects the business constraint that only one subscription can be selected at a time.

### Shared JSON Data Source

The backend API and frontend fallback use the same JSON configuration files.

This provides genuine API-driven catalogue loading without introducing database infrastructure or maintaining duplicate data sources.

### API Initialization and Resilience

The catalogue is loaded before mounting the bundle provider.

A centralized data module provides the active configuration to the existing reducer, selectors, pricing utilities, and persistence layer.

The catalogue remains stable during an active shopping session.

A three-second request timeout and local JSON fallback allow the application to remain usable when the backend is unavailable or returns an invalid response.

For a larger production application, a dedicated catalogue context or dependency-injected data layer could support more complex catalogue updates.

### Explicit Persistence

Configuration changes are saved only when the user selects **Save my system for later**, following the requested save-and-return workflow.

Versioning and catalogue-based validation protect the application from malformed or outdated saved configurations.

### Responsive Layout Interpretation

The supplied desktop and mobile references establish the visual direction.

Additional expanded accordion states and intermediate responsive layouts were designed where exact references were unavailable.

Touch target sizes were increased on smaller screens where necessary to improve usability.

### Prototype Boundaries

The implementation focuses on the requested security bundle configuration experience and optional catalogue API.

Checkout is represented by a placeholder confirmation. Payment processing, financing applications, authentication, customer accounts, order fulfillment, and server-side configuration persistence are outside the assessment scope.

## Acknowledgements

The interface is based on the Figma references and product assets supplied for the EcomExperts technical assessment.

Product names, branding, and third-party assets remain the property of their respective owners.

This project is an assessment prototype and is not an official Wyze commerce application.
