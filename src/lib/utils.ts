import type { PriceTier } from '@/types/venue';

export const PRICE_TIERS: PriceTier[] = [
    { tier: 1, price: 150, label: 'Premium' },
    { tier: 2, price: 100, label: 'Standard' },
    { tier: 3, price: 75, label: 'Economy' },
];

export const formatPrice = (price: number): string => {
    return `$${price.toFixed(2)}`;
};

export const parseSeatId = (seatId: string): { section: string; row: number; seat: number } | null => {
    const parts = seatId.split('-');
    if (parts.length !== 3) return null;

    return {
        section: parts[0],
        row: parseInt(parts[1], 10),
        seat: parseInt(parts[2], 10),
    };
};

export const getSeatStatusColor = (status: string): string => {
    switch (status) {
        case 'available':
            return '#10b981'; // green
        case 'reserved':
            return '#d1d5db'; // gray-300
        case 'sold':
            return '#ef4444'; // red
        case 'held':
            return '#d1d5db'; // gray-300
        default:
            return '#6b7280'; // gray
    }
};

export const getSeatStatusLabel = (status: string): string => {
    return status.charAt(0).toUpperCase() + status.slice(1);
};
