import React, { useMemo } from 'react';

const TX_TYPES = ['ALL', 'Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Other'];

export default function LedgerView({ state, dispatch }) {
  const { items, viewFilters } = state;

  const visibleItems = useMemo(() => {
    return items
      .filter(i => {
        if (viewFilters.keyword && !i.heading.toLowerCase().includes(viewFilters.keyword.toLowerCase())) return false;
        if (viewFilters.type !== 'ALL' && i.classification !== viewFilters.type) return false;
        if (viewFilters.rangeStart && i.timestamp < viewFilters.rangeStart) return false;
        if (viewFilters.rangeEnd && i.timestamp > viewFilters.rangeEnd) return false;
        return true;
      })
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }, [items, viewFilters]);

  const updateFilter = (k, v) => dispatch({ type: 'MODIFY_FILTERS', payload: { [k]: v } });

  return (
    <div className="flex flex-col gap-6">
      <div className="surface-card p-6 rounded-xl border border-outline">
        <h3 className="text-sm font-bold text-secondary uppercase tracking-widest mb-4">View Controls</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input 
            type="text" 
            className="field-input" 
            placeholder="Search headings..." 
            value={viewFilters.keyword}
            onChange={e => updateFilter('keyword', e.target.value)}
          />
          <select 
            className="field-input" 
            value={viewFilters.type}
            onChange={e => updateFilter('type', e.target.value)}
          >
            {TX_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <input 
            type="date" 
            className="field-input" 
            value={viewFilters.rangeStart}
            onChange={e => updateFilter('rangeStart', e.target.value)}
          />
          <input 
            type="date" 
            className="field-input" 
            value={viewFilters.rangeEnd}
            onChange={e => updateFilter('rangeEnd', e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {viewFilters.rangeStart && viewFilters.rangeEnd && viewFilters.rangeStart > viewFilters.rangeEnd && (
          <div className="alert-banner mb-4">
            Invalid date range: From date cannot be after To date
          </div>
        )}
        
        {visibleItems.length === 0 ? (
          <div className="text-center p-12 text-secondary surface-card rounded-xl border border-outline">
            No expenses found
          </div>
        ) : (
          visibleItems.map(item => (
            <div key={item._uuid} className="surface-card p-5 rounded-xl border border-outline flex flex-col md:flex-row justify-between items-center gap-4 hover-lift">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-xl font-bold text-primary">{item.heading}</h4>
                  <span className="text-xs font-bold px-2 py-1 bg-elevated text-accent rounded-full border border-outline uppercase">
                    {item.classification}
                  </span>
                </div>
                <div className="text-sm text-secondary mb-2 font-mono">{item.timestamp}</div>
                {item.remarks && <p className="text-sm text-secondary bg-base p-3 rounded-lg border border-outline">{item.remarks}</p>}
              </div>
              <div className="flex flex-col items-end gap-3 w-full md:w-auto">
                <div className="text-2xl font-black text-primary">₹{item.cost.toFixed(2)}</div>
                <div className="flex gap-2 w-full md:w-auto">
                  <button className="btn-ghost flex-1 md:flex-none" onClick={() => dispatch({ type: 'START_DRAFT', payload: item })}>Revise</button>
                  <button className="btn-danger flex-1 md:flex-none" onClick={() => dispatch({ type: 'ERASE_ENTRY', payload: item._uuid })}>Erase</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
