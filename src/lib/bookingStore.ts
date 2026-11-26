"use client";

import { useSyncExternalStore } from "react";

export interface BookingState {
  direction: string;
  doctorId: string;
  note: string;
  modalOpen: boolean;
}

let state: BookingState = { direction: "", doctorId: "", note: "", modalOpen: false };
const subs = new Set<() => void>();

function emit() {
  subs.forEach((f) => f());
}

export const booking = {
  get: () => state,
  set(patch: Partial<BookingState>) {
    state = { ...state, ...patch };
    emit();
  },
  /** Открыть окно записи, при желании — с предзаполнением. */
  open(patch: Partial<Omit<BookingState, "modalOpen">> = {}) {
    state = { ...state, ...patch, modalOpen: true };
    emit();
  },
  close() {
    state = { ...state, modalOpen: false };
    emit();
  },
  subscribe(cb: () => void) {
    subs.add(cb);
    return () => subs.delete(cb);
  },
};

export function useBooking(): BookingState {
  return useSyncExternalStore(booking.subscribe, booking.get, booking.get);
}
