import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { isValidDate, autoCorrectDates } from '../utils/dateUtils';

interface SearchState {
  location: string;
  checkIn: string;
  checkOut: string;
  guests: string;
}

interface SearchContextType extends SearchState {
  setLocation: (val: string) => void;
  setCheckIn: (val: string) => void;
  setCheckOut: (val: string) => void;
  setGuests: (val: string) => void;
  updateSearch: (newState: Partial<SearchState>) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const SearchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Initial state from URL or defaults
  const [state, setState] = useState<SearchState>(() => {
    const loc = searchParams.get('location') || '';
    const ci = searchParams.get('checkIn') || '';
    const co = searchParams.get('checkOut') || '';
    const g = searchParams.get('guests') || '1';

    // Basic validation for initial load
    const validCI = isValidDate(ci) ? ci : '';
    const validCO = isValidDate(co) ? co : '';
    
    return {
      location: loc,
      checkIn: validCI,
      checkOut: validCO,
      guests: g
    };
  });

  // Sync Context -> URL
  const syncToURL = useCallback((newState: SearchState) => {
    const params = new URLSearchParams();
    if (newState.location) params.set('location', newState.location);
    if (newState.checkIn) params.set('checkIn', newState.checkIn);
    if (newState.checkOut) params.set('checkOut', newState.checkOut);
    if (newState.guests) params.set('guests', newState.guests);
    setSearchParams(params, { replace: true });
  }, [setSearchParams]);

  // Handle updates with auto-correction
  const updateSearch = useCallback((updates: Partial<SearchState>) => {
    setState(prev => {
      const combined = { ...prev, ...updates };
      
      // Auto-correct if checkIn or checkOut changes
      if (updates.checkIn || updates.checkOut) {
        const corrected = autoCorrectDates(combined.checkIn, combined.checkOut);
        combined.checkIn = corrected.checkIn;
        combined.checkOut = corrected.checkOut;
      }

      syncToURL(combined);
      return combined;
    });
  }, [syncToURL]);

  // Sync URL -> Context on page load/navigation
  useEffect(() => {
    const loc = searchParams.get('location') || '';
    const ci = searchParams.get('checkIn') || '';
    const co = searchParams.get('checkOut') || '';
    const g = searchParams.get('guests') || '1';

    if (loc !== state.location || ci !== state.checkIn || co !== state.checkOut || g !== state.guests) {
      setState({
        location: loc,
        checkIn: isValidDate(ci) ? ci : state.checkIn,
        checkOut: isValidDate(co) ? co : state.checkOut,
        guests: g
      });
    }
  }, [searchParams]);

  const value = {
    ...state,
    setLocation: (location: string) => updateSearch({ location }),
    setCheckIn: (checkIn: string) => updateSearch({ checkIn }),
    setCheckOut: (checkOut: string) => updateSearch({ checkOut }),
    setGuests: (guests: string) => updateSearch({ guests }),
    updateSearch
  };

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
};

export const useSearchContext = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearchContext must be used within a SearchProvider');
  }
  return context;
};
