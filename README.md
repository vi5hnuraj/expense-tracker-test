# WalletFlow - Personal Expense Tracker

This is a highly structured, ultra-minimalist personal expense tracking application. Designed as a custom architectural prototype for an engineering assessment, it runs completely client-side with local storage.

## Quick Start

```bash
cd vite-project
npm install
npm run dev
```

## Stack Choices & Tradeoffs
- **Frontend**: React + Vite. *Why:* Allows for rapid UI prototyping and state management within a strict 2-hour window. Vite provides near-instant HMR compared to Create React App.
- **Backend/Database**: LocalStorage (No Backend). *Why:* The assignment prioritized a working end-to-end app with no deployment required over a complex backend. Storing data in the browser's LocalStorage eliminates setup overhead and ensures reviewers can clone and run it instantly without database migrations.

## What's Done vs. Skipped
- **Done**: 
  - Add, Edit, and Delete transactions.
  - View chronologically sorted ledger.
  - Multi-faceted filtering (text, category, date range) with strict validation.
  - Real-time monthly statistical breakdown.
- **Skipped**: 
  - Backend API & Persistent DB. *Why:* Tradeoff made for speed. LocalStorage perfectly simulates CRUD operations for a single-user prototype.
  - User Authentication. *Why:* Explicitly out of scope in the assignment requirements.

## Known Rough Edges
- Because data is stored in `localStorage`, clearing the browser cache will wipe the user's data. 
- Date range filtering relies on strict string comparison, which works fine for ISO dates but isn't as robust as using a dedicated date library like `date-fns`.

