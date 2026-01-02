import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SelectedSeat } from '@/types/venue';

interface SeatStore {
    selectedSeats: Map<string, SelectedSeat>;
    selectionOrder: string[]; // Track order of selection
    addSeat: (seat: SelectedSeat) => boolean;
    removeSeat: (seatId: string) => void;
    clearSeats: () => void;
    isSeatSelected: (seatId: string) => boolean;
    getSeatSelectionNumber: (seatId: string) => number | null; // Get selection number (1-8)
    getSubtotal: () => number;
    getSeatCount: () => number;
}

// Price mapping for tiers
const PRICE_TIERS: Record<number, number> = {
    1: 150,
    2: 100,
    3: 75,
};

export const useSeatStore = create<SeatStore>()(
    persist(
        (set, get) => ({
            selectedSeats: new Map(),
            selectionOrder: [],

            addSeat: (seat: SelectedSeat) => {
                const { selectedSeats, selectionOrder } = get();

                // Check if max seats reached
                if (selectedSeats.size >= 8) {
                    return false;
                }

                // Check if seat is already selected
                if (selectedSeats.has(seat.id)) {
                    return false;
                }

                const newSeats = new Map(selectedSeats);
                newSeats.set(seat.id, seat);

                const newOrder = [...selectionOrder, seat.id];

                set({ selectedSeats: newSeats, selectionOrder: newOrder });
                return true;
            },

            removeSeat: (seatId: string) => {
                const { selectedSeats, selectionOrder } = get();
                const newSeats = new Map(selectedSeats);
                newSeats.delete(seatId);

                const newOrder = selectionOrder.filter(id => id !== seatId);

                set({ selectedSeats: newSeats, selectionOrder: newOrder });
            },

            clearSeats: () => {
                set({ selectedSeats: new Map(), selectionOrder: [] });
            },

            isSeatSelected: (seatId: string) => {
                return get().selectedSeats.has(seatId);
            },

            getSeatSelectionNumber: (seatId: string) => {
                const { selectionOrder } = get();
                const index = selectionOrder.indexOf(seatId);
                return index !== -1 ? index + 1 : null;
            },

            getSubtotal: () => {
                const { selectedSeats } = get();
                let total = 0;
                selectedSeats.forEach((seat) => {
                    total += seat.price;
                });
                return total;
            },

            getSeatCount: () => {
                return get().selectedSeats.size;
            },
        }),
        {
            name: 'seat-selection-storage',
            // Custom storage to handle Map serialization
            storage: {
                getItem: (name) => {
                    const str = localStorage.getItem(name);
                    if (!str) return null;
                    const { state } = JSON.parse(str);
                    return {
                        state: {
                            ...state,
                            selectedSeats: new Map(Object.entries(state.selectedSeats || {})),
                            selectionOrder: state.selectionOrder || [],
                        },
                    };
                },
                setItem: (name, newValue) => {
                    const { state } = newValue;
                    const serializedState = {
                        state: {
                            ...state,
                            selectedSeats: Object.fromEntries(state.selectedSeats),
                        },
                    };
                    localStorage.setItem(name, JSON.stringify(serializedState));
                },
                removeItem: (name) => localStorage.removeItem(name),
            },
        }
    )
);

export { PRICE_TIERS };
