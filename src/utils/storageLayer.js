export const fetchLedger = () => {
  try {
    const data = localStorage.getItem('__fiscal_ledger_v2__');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const syncLedger = (data) => {
  try {
    localStorage.setItem('__fiscal_ledger_v2__', JSON.stringify(data));
  } catch (e) {
    console.error("Storage error:", e);
  }
};
