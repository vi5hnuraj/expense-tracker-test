import React from 'react';

export default function StatWidget({ items }) {
  const m = new Date().getMonth();
  const y = new Date().getFullYear();

  const cycleItems = items.filter(i => {
    const d = new Date(i.timestamp);
    return d.getMonth() === m && d.getFullYear() === y;
  });

  const sum = cycleItems.reduce((acc, i) => acc + i.cost, 0);

  const partition = cycleItems.reduce((acc, i) => {
    acc[i.classification] = (acc[i.classification] || 0) + i.cost;
    return acc;
  }, {});

  const cycleName = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <div className="surface-card p-6 rounded-xl border border-outline mt-6">
      <h2 className="text-lg font-bold mb-4 text-primary">Cycle: {cycleName}</h2>
      
      <div className="bg-elevated p-4 rounded-lg mb-4 text-center border border-outline">
        <div className="text-sm text-secondary tracking-widest uppercase mb-1">Total Outflow</div>
        <div className="text-3xl font-extrabold text-accent">₹{sum.toFixed(2)}</div>
      </div>
      
      <div className="flex flex-col gap-2">
        {Object.entries(partition).map(([type, val]) => (
          <div key={type} className="flex justify-between p-3 bg-base rounded-md border border-outline">
            <span className="text-secondary font-medium">{type}</span>
            <span className="text-primary font-bold">₹{val.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
