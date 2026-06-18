import { fetchLedger, syncLedger } from '../utils/storageLayer';

export const initialState = {
  items: fetchLedger(),
  activeDraft: null,
  viewFilters: {
    keyword: '',
    type: 'ALL',
    rangeStart: '',
    rangeEnd: ''
  }
};

export function ledgerReducer(state, action) {
  let nextState;
  
  switch (action.type) {
    case 'COMMIT_ENTRY': {
      const payload = { ...action.payload, _uuid: crypto.randomUUID() };
      nextState = { ...state, items: [...state.items, payload] };
      break;
    }
    case 'REVISE_ENTRY': {
      const updatedItems = state.items.map(item => 
        item._uuid === action.payload._uuid ? { ...item, ...action.payload } : item
      );
      nextState = { ...state, items: updatedItems, activeDraft: null };
      break;
    }
    case 'ERASE_ENTRY': {
      nextState = { ...state, items: state.items.filter(i => i._uuid !== action.payload) };
      break;
    }
    case 'START_DRAFT': {
      return { ...state, activeDraft: action.payload };
    }
    case 'CANCEL_DRAFT': {
      return { ...state, activeDraft: null };
    }
    case 'MODIFY_FILTERS': {
      return { ...state, viewFilters: { ...state.viewFilters, ...action.payload } };
    }
    default:
      return state;
  }
  
  syncLedger(nextState.items);
  return nextState;
}
