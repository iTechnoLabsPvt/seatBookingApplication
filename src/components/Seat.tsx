'use client';

import React, { memo } from 'react';
import type { Seat as SeatType, SelectedSeat } from '@/types/venue';
import { useSeatStore, PRICE_TIERS } from '@/store/seatStore';

interface SeatProps {
    seat: SeatType;
    sectionId: string;
    sectionLabel: string;
    rowIndex: number;
    onSeatClick: (seat: SelectedSeat) => void;
    onSeatFocus: (seat: SelectedSeat | null) => void;
    onSeatHover: (seat: SelectedSeat | null, e?: React.MouseEvent) => void;
}

const Seat: React.FC<SeatProps> = memo(({
    seat,
    sectionId,
    sectionLabel,
    rowIndex,
    onSeatClick,
    onSeatFocus,
    onSeatHover,
}) => {
    // Optimized selectors - only re-render when this specific seat's state changes
    const isSelected = useSeatStore((state) => state.selectedSeats.has(seat.id));
    const selectionNumber = useSeatStore((state) => {
        const index = state.selectionOrder.indexOf(seat.id);
        return index !== -1 ? index + 1 : null;
    });
    const isDisabled = seat.status !== 'available' && !isSelected;

    const handleClick = () => {
        if (isDisabled) return;

        const selectedSeat: SelectedSeat = {
            ...seat,
            sectionId,
            sectionLabel,
            rowIndex,
            price: PRICE_TIERS[seat.priceTier] || 0,
        };

        onSeatClick(selectedSeat);
    };

    const handleMouseEnter = (e: React.MouseEvent) => {
        const selectedSeat: SelectedSeat = {
            ...seat,
            sectionId,
            sectionLabel,
            rowIndex,
            price: PRICE_TIERS[seat.priceTier] || 0,
        };
        onSeatHover(selectedSeat, e);
    };

    const handleMouseLeave = () => {
        onSeatHover(null);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
        }
    };

    const handleFocus = () => {
        const selectedSeat: SelectedSeat = {
            ...seat,
            sectionId,
            sectionLabel,
            rowIndex,
            price: PRICE_TIERS[seat.priceTier] || 0,
        };
        onSeatFocus(selectedSeat);
    };

    const handleBlur = () => {
        onSeatFocus(null);
    };

    const getSeatStyle = () => {
        if (isSelected) {
            return 'bg-blue-500 text-white border-blue-600 hover:bg-blue-600';
        }
        if (seat.status === 'available') {
            return 'bg-green-500 text-white border-green-600 hover:bg-green-600';
        }
        if (seat.status === 'reserved' || seat.status === 'held') {
            return 'bg-gray-300 text-gray-500 border-gray-400 cursor-not-allowed';
        }
        // sold
        return 'bg-red-500 text-white border-red-600 cursor-not-allowed';
    };

    const ariaLabel = `Section ${sectionLabel}, Row ${rowIndex}, Seat ${seat.col}, ${seat.status}, Price tier ${seat.priceTier}${isSelected ? `, selected as seat number ${selectionNumber}` : ''}`;

    return (
        <button
            onClick={handleClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onKeyDown={handleKeyDown}
            onFocus={handleFocus}
            onBlur={handleBlur}
            disabled={isDisabled}
            className={`
        relative w-8 h-8 md:w-10 md:h-10 rounded-full border-2 transition-all duration-200
        flex items-center justify-center text-xs md:text-sm font-bold
        ${getSeatStyle()}
        ${!isDisabled ? 'cursor-pointer' : ''}
      `}
            aria-label={ariaLabel}
            aria-pressed={isSelected}
            aria-disabled={isDisabled}
            tabIndex={isDisabled ? -1 : 0}
        >
            {isSelected && selectionNumber}
        </button>
    );
});

Seat.displayName = 'Seat';

export default Seat;
