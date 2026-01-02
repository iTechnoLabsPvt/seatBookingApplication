'use client';

import { useState, useEffect } from 'react';
import type { Venue } from '@/types/venue';

export const useVenueData = () => {
    const [venue, setVenue] = useState<Venue | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchVenue = async () => {
            try {
                const response = await fetch('/venue.json');
                if (!response.ok) {
                    throw new Error('Failed to load venue data');
                }
                const data = await response.json();
                setVenue(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Unknown error');
            } finally {
                setLoading(false);
            }
        };

        fetchVenue();
    }, []);

    return { venue, loading, error };
};
