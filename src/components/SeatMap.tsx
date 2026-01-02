'use client';

import React, { useState } from 'react';
import type { Venue, SelectedSeat } from '@/types/venue';
import Seat from './Seat';
import SeatTooltip from './SeatTooltip';
import { useSeatStore } from '@/store/seatStore';

interface SeatMapProps {
    venue: Venue;
    onSeatFocus: (seat: SelectedSeat | null) => void;
}

const SeatMap: React.FC<SeatMapProps> = ({ venue, onSeatFocus }) => {
    const addSeat = useSeatStore((state) => state.addSeat);
    const removeSeat = useSeatStore((state) => state.removeSeat);
    const isSeatSelected = useSeatStore((state) => state.isSeatSelected);

    const [hoveredSeat, setHoveredSeat] = useState<SelectedSeat | null>(null);
    const [tooltipPosition, setTooltipPosition] = useState<{ x: number; y: number } | null>(null);

    const handleSeatClick = (seat: SelectedSeat) => {
        if (isSeatSelected(seat.id)) {
            removeSeat(seat.id);
        } else {
            const success = addSeat(seat);
            if (!success) {
                alert('Maximum 8 seats can be selected');
            }
        }
    };

    const handleSeatHover = (seat: SelectedSeat | null, e?: React.MouseEvent) => {
        if (seat && e) {
            setHoveredSeat(seat);
            setTooltipPosition({ x: e.clientX, y: e.clientY });
        } else {
            setHoveredSeat(null);
            setTooltipPosition(null);
        }
    };

    return (
        <div className="w-full bg-white dark:bg-gray-800 rounded-lg p-4 md:p-6 overflow-auto relative">
            <SeatTooltip seat={hoveredSeat} position={tooltipPosition} />

            {/* Screen/Stage indicator */}
            <div className="mb-8">
                <div className="w-full max-w-3xl mx-auto">
                    <div className="bg-gradient-to-b from-gray-700 to-gray-600 text-white text-center py-2 rounded-t-2xl shadow-lg">
                        <span className="text-sm md:text-base font-semibold">SCREEN / STAGE</span>
                    </div>
                    <div className="h-1 bg-gradient-to-b from-gray-600 to-transparent"></div>
                </div>
            </div>

            {/* Sections */}
            <div className="space-y-8">
                {venue.sections.map((section) => (
                    <div key={section.id} className="space-y-3">
                        {/* Section label */}
                        <div className="flex items-center gap-2">
                            <h3 className="text-sm md:text-base font-semibold text-gray-700 dark:text-gray-300">
                                {section.label}
                            </h3>
                            <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600"></div>
                        </div>

                        {/* Rows */}
                        <div className="space-y-2">
                            {section.rows.map((row) => (
                                <div key={`${section.id}-${row.index}`} className="flex items-center gap-2 justify-center">
                                    {/* Row label */}
                                    <div className="w-8 md:w-10 text-center">
                                        <span className="text-xs md:text-sm font-medium text-gray-600 dark:text-gray-400">
                                            {row.index}
                                        </span>
                                    </div>

                                    {/* Seats in row */}
                                    <div className="flex gap-1 md:gap-2 flex-wrap justify-center">
                                        {row.seats.map((seat) => (
                                            <Seat
                                                key={seat.id}
                                                seat={seat}
                                                sectionId={section.id}
                                                sectionLabel={section.label}
                                                rowIndex={row.index}
                                                onSeatClick={handleSeatClick}
                                                onSeatFocus={onSeatFocus}
                                                onSeatHover={handleSeatHover}
                                            />
                                        ))}
                                    </div>

                                    {/* Row label (right side) */}
                                    <div className="w-8 md:w-10 text-center">
                                        <span className="text-xs md:text-sm font-medium text-gray-600 dark:text-gray-400">
                                            {row.index}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Legend */}
            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex flex-wrap gap-4 justify-center items-center text-xs md:text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-green-500 border-2 border-green-600 rounded-full"></div>
                        <span className="text-gray-600 dark:text-gray-400">Available</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-blue-500 border-2 border-blue-600 rounded-full"></div>
                        <span className="text-gray-600 dark:text-gray-400">Selected</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-gray-300 border-2 border-gray-400 rounded-full"></div>
                        <span className="text-gray-600 dark:text-gray-400">Reserved</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-red-500 border-2 border-red-600 rounded-full"></div>
                        <span className="text-gray-600 dark:text-gray-400">Sold</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SeatMap;
