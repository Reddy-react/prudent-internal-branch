# Loan Management Dashboard

A comprehensive loan management system built with React, TypeScript, and Redux Toolkit. This application demonstrates a professional dashboard for managing loan applications with advanced features like file uploads, filtering, and real-time status tracking.

## Features

### Dashboard (View 1)
- **Stats Cards**: Display key metrics including total loans, action required, proceed with caution, batch processed, and total qualified income
- **Data Table**: View all loans with applicant details, statement period, qualified income, and status
- **Server-Side Search**: Search loans by applicant name or ID with simulated API calls
- **Client-Side Filtering**: Filter loans by status without additional API calls
- **Pagination**: Navigate through loan records (visual implementation)

### Create Loan Flow (View 2)
- **Form Validation**: React Hook Form with comprehensive validation
- **File Upload**: Drag-and-drop zone with file size validation (max 50MB)
- **File Management**: View uploaded files and remove them individually
- **Multi-field Form**: Loan name, income period selection, and additional comments

### Upload Modal (View 3)
- **Async Simulation**: 9-second countdown timer simulating file upload
- **Progress Bar**: Visual feedback during upload process
- **Cancelable**: Ability to cancel upload mid-process
- **Success Redirect**: Automatically redirects to dashboard after successful upload

## Technical Stack

- **Language**: TypeScript (strict mode, no 'any' types)
- **Framework**: React 19
- **State Management**: Redux Toolkit
- **Routing**: React Router DOM v6
- **Form Handling**: React Hook Form
- **Bundler**: Webpack 5
- **Styling**: Pure CSS (no framework dependencies for maximum compatibility)

## Project Structure

```
load-dashboard/
├── src/
│   ├── components/
│   │   ├── Dashboard/
│   │   │   ├── StatsCard.tsx
│   │   │   └── LoanTable.tsx
│   │   ├── CreateLoan/
│   │   │   └── FileUploadZone.tsx
│   │   └── UploadModal/
│   │       └── UploadModal.tsx
│   ├── pages/
│   │   ├── Dashboard/
│   │   │   └── Dashboard.tsx
│   │   └── CreateLoan/
│   │       └── CreateLoan.tsx
│   ├── store/
│   │   ├── store.ts
│   │   ├── loansSlice.ts
│   │   └── hooks.ts
│   ├── services/
│   │   └── api.ts
│   ├── types/
│   │   └── Loan.ts
│   ├── styles/
│   │   ├── Dashboard.css
│   │   ├── StatsCard.css
│   │   ├── LoanTable.css
│   │   ├── CreateLoan.css
│   │   ├── FileUpload.css
│   │   └── UploadModal.css
│   ├── App.tsx
│   ├── App.css
│   └── index.tsx
├── public/
│   └── index.html
├── webpack.config.js
├── tsconfig.json
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher recommended)
- Yarn package manager

### Steps

1. **Clone or navigate to the repository**
   ```bash
   cd load-dashboard
   ```

2. **Install dependencies**
   ```bash
   yarn install
   ```

3. **Start development server**
   ```bash
   yarn start
   ```

4. **Build for production**
   ```bash
   yarn build
   ```

The application will automatically open at `http://localhost:3000`

## Available Scripts

- `yarn start` - Starts the development server with hot reload
- `yarn build` - Creates an optimized production build

## Key Implementation Details

### State Management
- Redux Toolkit for global state
- Async thunks for simulated API calls
- Client-side filtering separated from server-side search

### Mock API
- `getLoans(searchQuery)` - Simulates server-side loan search (500ms delay)
- `getLoanStats()` - Fetches dashboard statistics (300ms delay)
- `createLoan(payload)` - Simulates loan creation with 9-second upload (9000ms delay)

### Type Safety
- Strict TypeScript configuration
- Comprehensive type definitions for all data models
- No use of 'any' type throughout the codebase

### Filtering Logic
- **Server-Side**: Search input triggers API call to fetch filtered loans
- **Client-Side**: Status dropdown filters already loaded data in memory

### File Upload
- Drag-and-drop support
- File size validation (50MB max)
- Multiple file support
- Individual file removal

## Design Decisions

1. **No UI Framework**: Built with pure CSS to ensure compatibility with Node 16 and avoid dependency issues
2. **Redux Toolkit**: Chosen for robust state management and built-in async handling
3. **Webpack**: Used instead of Vite due to Node.js version constraints
4. **Component Architecture**: Separated presentational and container components for reusability
5. **CSS Modules Approach**: Individual CSS files per component for maintainability

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES2020 JavaScript features

## Future Enhancements

- Actual backend integration
- Real pagination with server-side support
- Advanced filtering options
- Loan detail view
- Export functionality
- Dark mode support

## Author

Built as a frontend assessment project demonstrating proficiency in React, TypeScript, and modern web development practices.

## License

MIT
