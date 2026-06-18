import React, { useReducer } from 'react';
import { ledgerReducer, initialState } from './reducers/ledgerReducer';
import LedgerView from './views/LedgerView';
import EntryModal from './views/EntryModal';
import StatWidget from './views/StatWidget';
import './index.css';

export default function App() {
  const [state, dispatch] = useReducer(ledgerReducer, initialState);

  return (
    <div className="min-h-screen bg-bg-app text-text-primary p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 flex flex-col md:flex-row items-center gap-4 text-center md:text-left border-b border-outline pb-6">
          <div style={{ background: 'rgba(16, 185, 129, 0.15)', padding: '1rem', borderRadius: '1rem', border: '1px solid rgba(16, 185, 129, 0.3)', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
              <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
              <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
            </svg>
          </div>
          <div>
            <h1 className="text-4xl font-black tracking-tighter text-primary">Wallet<span className="text-accent">Flow</span></h1>
            <p className="text-secondary mt-1 font-medium text-sm">Smart personal finance tracking.</p>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-96 flex flex-col gap-6">
            <EntryModal draft={state.activeDraft} dispatch={dispatch} />
            <StatWidget items={state.items} />
          </aside>
          <main className="flex-1">
            <LedgerView state={state} dispatch={dispatch} />
          </main>
        </div>
      </div>
    </div>
  );
}
