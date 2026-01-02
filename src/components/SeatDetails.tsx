'use client';

import React from 'react';
import type { SelectedSeat } from '@/types/venue';
import { formatPrice, getSeatStatusLabel } from '@/lib/utils';

interface SeatDetailsProps {
    seat: SelectedSeat | null;
}

const SeatDetails: React.FC<SeatDetailsProps> = ({ seat }) => {
    if (!seat) {
        return (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
                <p className="text-gray-500 dark:text-gray-400 text-center">
                    Click or focus on a seat to view details
                </p>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                Seat Details
            </h3>
            <div className="space-y-2">
                <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Section:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{seat.sectionLabel}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Row:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{seat.rowIndex}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Seat:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{seat.col}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Price:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{formatPrice(seat.price)}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Status:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{getSeatStatusLabel(seat.status)}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Seat ID:</span>
                    <span className="font-mono text-sm text-gray-900 dark:text-white">{seat.id}</span>
                </div>
            </div>
        </div>
    );
};

export default SeatDetails;
