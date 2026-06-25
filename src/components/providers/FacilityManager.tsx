'use client';

import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { LOCATIONS, type LocationId } from '@/lib/constants';

interface FacilityState {
  scrollProgress: number;       // 0–1 overall scroll progress
  activeLocation: LocationId;   // Current facility location
  locationProgress: number;     // 0–1 progress within current location
  scrollVelocity: number;       // Speed of scrolling
  isBooted: boolean;            // Has boot sequence completed
  setBooted: () => void;
}

const FacilityContext = createContext<FacilityState>({
  scrollProgress: 0,
  activeLocation: 'boot',
  locationProgress: 0,
  scrollVelocity: 0,
  isBooted: false,
  setBooted: () => {},
});

export function useFacility() {
  return useContext(FacilityContext);
}

// Calculate scroll ranges for each location
const locationRanges = (() => {
  const scrollableLocations = LOCATIONS.filter(l => l.scrollHeight > 0);
  const totalHeight = scrollableLocations.reduce((sum, l) => sum + l.scrollHeight, 0);
  let cumulative = 0;
  
  return scrollableLocations.map(loc => {
    const start = cumulative / totalHeight;
    cumulative += loc.scrollHeight;
    const end = cumulative / totalHeight;
    return { id: loc.id, start, end };
  });
})();

export function getLocationAtProgress(progress: number): { id: LocationId; localProgress: number } {
  for (const range of locationRanges) {
    if (progress <= range.end) {
      const localProgress = (progress - range.start) / (range.end - range.start);
      return { id: range.id as LocationId, localProgress: Math.max(0, Math.min(1, localProgress)) };
    }
  }
  const last = locationRanges[locationRanges.length - 1];
  return { id: last.id as LocationId, localProgress: 1 };
}

export function FacilityManager({ children }: { children: React.ReactNode }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeLocation, setActiveLocation] = useState<LocationId>('identity');
  const [locationProgress, setLocationProgress] = useState(0);
  const [scrollVelocity, setScrollVelocity] = useState(0);
  const [isBooted, setIsBooted] = useState(false);
  const lastScrollY = useRef(0);
  const rafId = useRef<number>(0);

  const setBooted = useCallback(() => {
    setIsBooted(true);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('portfolio-booted', '1');
    }
  }, []);

  useEffect(() => {
    // Check if already booted this session
    if (typeof window !== 'undefined' && sessionStorage.getItem('portfolio-booted')) {
      setIsBooted(true);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);

      rafId.current = requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? scrollY / maxScroll : 0;

        setScrollProgress(progress);
        setScrollVelocity(Math.abs(scrollY - lastScrollY.current));
        lastScrollY.current = scrollY;

        const { id, localProgress } = getLocationAtProgress(progress);
        setActiveLocation(id);
        setLocationProgress(localProgress);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <FacilityContext.Provider
      value={{
        scrollProgress,
        activeLocation,
        locationProgress,
        scrollVelocity,
        isBooted,
        setBooted,
      }}
    >
      {children}
    </FacilityContext.Provider>
  );
}
