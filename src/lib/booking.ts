import { site } from "@/content/site";

export interface BookingPayload {
  direction: string;
  doctor: string;
  day: string;
  time: string;
  name: string;
  phone: string;
  comment: string;
}

/** Текст заявки для мессенджера. */
export function buildBookingText(p: BookingPayload): string {
  const lines = [
    `Здравствуйте! Хочу записаться в «${site.name}».`,
    p.direction && `Направление: ${p.direction}`,
    p.doctor && `Врач: ${p.doctor}`,
    (p.day || p.time) && `Удобно: ${[p.day, p.time].filter(Boolean).join(", ")}`,
    `Имя: ${p.name}`,
    `Телефон: ${p.phone}`,
    p.comment && `Комментарий: ${p.comment}`,
  ];
  return lines.filter(Boolean).join("\n");
}

export const telLink = (phone: string) => `tel:+${phone.replace(/\D/g, "")}`;
