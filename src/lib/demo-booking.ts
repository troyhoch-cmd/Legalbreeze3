function getBookingUrl(value?: string): string | undefined {
  if (!value) return;

  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && !url.username && !url.password) return url.href;
  } catch {
    // The existing contact form remains available if the scheduling URL is invalid.
  }
}

export const demoBookingUrl = getBookingUrl(import.meta.env.VITE_LEGALBREEZE_DEMO_BOOKING_URL);
export const demoBookingHref = demoBookingUrl ?? '/contact?intent=demo';
