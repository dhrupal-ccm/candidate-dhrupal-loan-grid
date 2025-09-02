# Loan Grid Application

A Vue 3 application for displaying and managing loan data with filtering, sorting, and infinite scroll capabilities.

## Features

- Display loan data in a sortable grid
- Comprehensive filtering system:
  - Search term for general text search
  - Status dropdown (All/Pending/Approved/Rejected)
  - Amount range filter:
    - Toggle between min/max input
    - Numerical validation
    - Dynamic filtering as you type
  - Date range filter:
    - Close date period selection
    - From/To date pickers
    - Automatic date validation
  - Clear filters button to reset all filtering options
- Infinite scrolling for efficient data loading
- Adjustable page size selection
- Responsive design

## Tech Stack

- Vue 3
- TypeScript
- Pinia (State Management)
- Vite (Build Tool)
- Vitest (Testing)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. Clone the repository
```bash
git clone [your-repo-url]
cd candidate-dhrupal-loan-grid
```

2. Install dependencies
```bash
npm install
```

3. Run development server
```bash
npm run dev
```

4. Run tests
```bash
npm run test
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/         # Vue components
│   ├── Filters.vue
│   ├── LoanTable.vue
│   └── ...
├── stores/            # Pinia stores
│   └── loanStore.ts
├── types/             # TypeScript types
│   └── loan.ts
└── tests/            # Test files
    └── LoanTable.spec.ts
```

## Data Generation

The application automatically generates sample loan data before running the development server or building for production. This is handled by the `generate:data` script.
