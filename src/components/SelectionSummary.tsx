'use client';

import React from 'react';
import { useSeatStore } from '@/store/seatStore';
import { formatPrice } from '@/lib/utils';

const SelectionSummary: React.FC = () => {
    const selectedSeats = useSeatStore((state) => state.selectedSeats);
    const clearSeats = useSeatStore((state) => state.clearSeats);
    const removeSeat = useSeatStore((state) => state.removeSeat);
    const getSubtotal = useSeatStore((state) => state.getSubtotal);
    const getSeatCount = useSeatStore((state) => state.getSeatCount);

    const seatCount = getSeatCount();
    const subtotal = getSubtotal();
    const seatsArray = Array.from(selectedSeats.values());

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Selected Seats ({seatCount}/8)
                </h3>
                {seatCount > 0 && (
                    <button
                        onClick={clearSeats}
                        className="text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 font-medium transition-colors"
                        aria-label="Clear all selected seats"
                    >
                        Clear All
                    </button>
                )}
            </div>

            {seatCount === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                    No seats selected
                </p>
            ) : (
                <>
                    <div className="space-y-2 mb-4 max-h-64 overflow-y-auto">
                        {seatsArray.map((seat) => (
                            <div
                                key={seat.id}
                                className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                            >
                                <div className="flex-1">
                                    <p className="font-medium text-gray-900 dark:text-white text-sm">
                                        {seat.sectionLabel} - Row {seat.rowIndex}, Seat {seat.col}
                                    </p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400">
                                        {formatPrice(seat.price)}
                                    </p>
                                </div>
                                <button
                                    onClick={() => removeSeat(seat.id)}
                                    className="ml-2 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-colors"
                                    aria-label={`Remove seat ${seat.id}`}
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
                        <div className="flex justify-between items-center">
                            <span className="text-lg font-semibold text-gray-900 dark:text-white">
                                Subtotal:
                            </span>
                            <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                {formatPrice(subtotal)}
                            </span>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default SelectionSummary;
