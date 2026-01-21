'use client';

import { useState, useEffect } from 'react';

/**
 * Custom hook to handle hydration for Zustand stores with persist middleware.
 * Returns false during SSR/hydration, true after client hydration is complete.
 * 
 * Usage:
 * const isHydrated = useHydration();
 * if (!isHydrated) return <Loading />;
 */
export function useHydration(): boolean {
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        setIsHydrated(true);
    }, []);

    return isHydrated;
}
