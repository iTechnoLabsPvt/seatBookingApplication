'use client';

import React from 'react';
import type { SelectedSeat } from '@/types/venue';
import { formatPrice, getSeatStatusLabel } from '@/lib/utils';

interface SeatTooltipProps {
    seat: SelectedSeat | null;
    position: { x: number; y: number } | null;
}

const SeatTooltip: React.FC<SeatTooltipProps> = ({ seat, position }) => {
    if (!seat || !position) return null;

    return (
        <div
            className="fixed z-[100] bg-gray-900/95 backdrop-blur-sm text-white text-xs rounded-md shadow-xl border border-gray-700 p-3 pointer-events-none transform -translate-x-1/2 -translate-y-full mt-[-8px]"
            style={{
                left: position.x,
                top: position.y,
            }}
        >
            <div className="font-semibold mb-1">
                {seat.sectionLabel} - Row {seat.rowIndex}
            </div>
            <div className="flex gap-2">
                <span>Seat {seat.col}</span>
                <span className="text-gray-300">|</span>
                <span>{formatPrice(seat.price)}</span>
            </div>
            <div className="mt-1 text-gray-300 capitalize">
                {getSeatStatusLabel(seat.status)}
            </div>
        </div>
    );
};

export default SeatTooltip;
