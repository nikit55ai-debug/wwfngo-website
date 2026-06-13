/**
 * Volunteer sign-up wiring.
 *
 * Delivery is free & backend-less: the form composes a pre-filled email to
 * VOLUNTEER_EMAIL via `mailto:`, which opens the visitor's own mail app.
 * Swap this for a server route (e.g. /api/volunteer) if automated delivery
 * without the visitor's mail client is needed later.
 */

export const VOLUNTEER_EMAIL = "bali.charan@gmail.com";

/** Window event the VolunteerModal listens for; any trigger can dispatch it. */
export const VOLUNTEER_EVENT = "open-volunteer-form";

/** Open the volunteer modal from anywhere on the page. */
export function openVolunteerForm() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(VOLUNTEER_EVENT));
  }
}

export type VolunteerDetails = {
  name: string;
  email: string;
  phone: string;
  city: string;
  interest: string;
  message: string;
};

/** Build the `mailto:` link carrying the submitted details. */
export function buildVolunteerMailto(d: VolunteerDetails): string {
  const subject = `Volunteer sign-up — ${d.name || "New volunteer"}`;
  const body = [
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone || "—"}`,
    `City: ${d.city || "—"}`,
    `Area of interest: ${d.interest || "—"}`,
    "",
    "Message:",
    d.message || "—",
    "",
    "— Sent from the Waste Pickers Welfare Foundation website",
  ].join("\n");

  return `mailto:${VOLUNTEER_EMAIL}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}
