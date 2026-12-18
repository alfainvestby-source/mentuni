import type { Lang } from "./i18n";

// TODO(owner): confirm this mailbox exists before launch. Bookings and checklist
// requests fall back to a mailto: link to it when VITE_FORM_ENDPOINT is not set.
export const CONTACT_EMAIL = "hello@mentuni.com";

export type City = "tallinn" | "helsinki" | "online";
export type Session = {
  id: string;
  city: City;
  lang: Lang;
  date: string; // ISO date, e.g. "2027-02-10"
  seatsLeft: number; // 0-2; 0 shows the waitlist
};

// Add real groups here. While the list is empty the page shows the
// "dates announced soon" message and the waitlist form.
export const SESSIONS: Session[] = [];

export const COMPANY = {
  name: "Altro Capital OÜ",
  // TODO(owner): add the Estonian registry code. It is shown in the privacy policy once set.
  regCode: "",
  address: "Kirsi 8-117, 10616 Tallinn, Estonia",
};
