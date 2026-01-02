'use client';

import { useState } from 'react';
import { useVenueData } from '@/hooks/useVenueData';
import SeatMap from '@/components/SeatMap';
import SeatDetails from '@/components/SeatDetails';
import SelectionSummary from '@/components/SelectionSummary';
import type { SelectedSeat } from '@/types/venue';

export default function Home() {
  const { venue, loading, error } = useVenueData();
  const [focusedSeat, setFocusedSeat] = useState<SelectedSeat | null>(null);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading venue data...</p>
        </div>
      </div>
    );
  }

  if (error || !venue) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <p className="text-red-600 dark:text-red-400 text-lg mb-2">Error loading venue</p>
          <p className="text-gray-600 dark:text-gray-400">{error || 'Unknown error'}</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            {venue.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Select up to 8 seats for your event
          </p>
        </header>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Seating map - takes 2 columns on large screens */}
          <div className="lg:col-span-2">
            <div className="h-[500px] md:h-[600px]">
              <SeatMap venue={venue} onSeatFocus={setFocusedSeat} />
            </div>
          </div>

          {/* Sidebar with details and selection */}
          <div className="space-y-6">
            <SeatDetails seat={focusedSeat} />
            <SelectionSummary />
          </div>
        </div>

      </div>
    </main>
  );
}
