"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { booking, useBooking } from "@/lib/bookingStore";
import { BookingForm } from "./BookingForm";

/** Глобальное окно записи на нативном <dialog>: фокус, Esc и затемнение — «из коробки». */
export function BookingDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const { modalOpen } = useBooking();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (modalOpen && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    }
    if (!modalOpen && d.open) d.close();
    if (!modalOpen) document.documentElement.style.overflow = "";
  }, [modalOpen]);

  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-labelledby="book-title"
      onClose={() => booking.close()}
      onClick={(e) => { if (e.target === ref.current) booking.close(); }}
      className="m-auto max-h-[92svh] w-[min(720px,calc(100vw-24px))] overflow-y-auto overscroll-contain rounded-[32px] bg-paper p-0 text-ink shadow-[0_40px_120px_-30px_rgba(43,31,54,.7)]"
    >
      <div className="relative p-6 sm:p-10">
        <button type="button" aria-label="Закрыть" onClick={() => booking.close()} className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-bg text-ink transition hover:bg-soft">
          <X size={20} />
        </button>
        <p className="eyebrow mb-2">Запись</p>
        <h2 id="book-title" className="mb-7 pr-12 text-3xl sm:text-4xl">Запишем на консультацию</h2>
        {modalOpen && <BookingForm idPrefix="dlg" />}
      </div>
    </dialog>
  );
}
