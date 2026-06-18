import React, { useState, useEffect } from 'react';

const TX_TYPES = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Other'];

export default function EntryModal({ draft, dispatch }) {
  const [formData, setFormData] = useState({
    heading: '',
    cost: '',
    classification: TX_TYPES[0],
    timestamp: new Date().toISOString().split('T')[0],
    remarks: ''
  });
  const [warning, setWarning] = useState('');

  useEffect(() => {
    if (draft) {
      setFormData({
        heading: draft.heading,
        cost: draft.cost,
        classification: draft.classification,
        timestamp: draft.timestamp,
        remarks: draft.remarks || ''
      });
    } else {
      setFormData({
        heading: '',
        cost: '',
        classification: TX_TYPES[0],
        timestamp: new Date().toISOString().split('T')[0],
        remarks: ''
      });
    }
  }, [draft]);

  const handleCommit = (e) => {
    e.preventDefault();
    setWarning('');

    if (!formData.heading.trim()) return setWarning('Heading is mandatory.');
    const parsedCost = parseFloat(formData.cost);
    if (isNaN(parsedCost) || parsedCost < 0) return setWarning('Cost must be positive.');

    const finalizedData = {
      ...formData,
      heading: formData.heading.trim(),
      cost: parsedCost,
      remarks: formData.remarks.trim()
    };

    if (draft) {
      dispatch({ type: 'REVISE_ENTRY', payload: { ...finalizedData, _uuid: draft._uuid } });
    } else {
      dispatch({ type: 'COMMIT_ENTRY', payload: finalizedData });
      setFormData(prev => ({ ...prev, heading: '', cost: '', remarks: '' }));
    }
  };

  return (
    <div className="surface-card p-6 rounded-xl border border-outline">
      <h3 className="text-xl font-bold mb-4 text-primary">
        {draft ? 'Revise Transaction' : 'Record Transaction'}
      </h3>
      
      {warning && <div className="alert-banner mb-4">{warning}</div>}
      
      <form onSubmit={handleCommit} className="flex flex-col gap-4">
        <div>
          <label className="field-label">Heading</label>
          <input 
            type="text" 
            className="field-input" 
            value={formData.heading} 
            onChange={e => setFormData({ ...formData, heading: e.target.value })} 
          />
        </div>

        <div className="grid-2">
          <div>
            <label className="field-label">Cost (₹)</label>
            <input 
              type="number" 
              step="0.01" 
              className="field-input" 
              value={formData.cost} 
              onChange={e => setFormData({ ...formData, cost: e.target.value })} 
            />
          </div>
          <div>
            <label className="field-label">Classification</label>
            <select 
              className="field-input" 
              value={formData.classification} 
              onChange={e => setFormData({ ...formData, classification: e.target.value })}
            >
              {TX_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="field-label">Timestamp</label>
          <input 
            type="date" 
            className="field-input" 
            value={formData.timestamp} 
            onChange={e => setFormData({ ...formData, timestamp: e.target.value })} 
            required 
          />
        </div>

        <div>
          <label className="field-label">Remarks</label>
          <textarea 
            className="field-input" 
            rows="2"
            value={formData.remarks} 
            onChange={e => setFormData({ ...formData, remarks: e.target.value })} 
          />
        </div>

        <div className="flex gap-2 mt-2">
          <button type="submit" className="btn-primary w-full">
            {draft ? 'Finalize' : 'Commit'}
          </button>
          {draft && (
            <button type="button" className="btn-secondary w-full" onClick={() => dispatch({ type: 'CANCEL_DRAFT' })}>
              Abort
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
