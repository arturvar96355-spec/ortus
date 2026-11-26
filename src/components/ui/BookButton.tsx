"use client";

import type { ComponentProps } from "react";
import { booking, type BookingState } from "@/lib/bookingStore";
import { Button } from "./Button";

type Props = Omit<ComponentProps<typeof Button>, "onClick"> & { prefill?: Partial<Pick<BookingState, "direction" | "doctorId" | "note">> };

/** Кнопка, открывающая окно записи (с предзаполнением). */
export function BookButton({ prefill, children, ...p }: Props) {
  return <Button type="button" onClick={() => booking.open(prefill)} {...p}>{children}</Button>;
}
