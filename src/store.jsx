import { createContext, useContext, useState } from 'react';
import { AIRCRAFT } from './aircraft.js';

const FleetContext = createContext(null);

export function FleetProvider({ children }) {
  const [shortlist, setShortlist] = useState([]);

  function addToShortlist(jetId) {
    setShortlist((current) => (current.includes(jetId) ? current : [...current, jetId]));
  }

  function removeFromShortlist(jetId) {
    setShortlist((current) => current.filter((id) => id !== jetId));
  }

  return (
    <FleetContext.Provider value={{ aircraft: AIRCRAFT, shortlist, addToShortlist, removeFromShortlist }}>
      {children}
    </FleetContext.Provider>
  );
}

export function useFleet() {
  const context = useContext(FleetContext);

  if (!context) {
    throw new Error('useFleet must be used inside FleetProvider.');
  }

  return context;
}
