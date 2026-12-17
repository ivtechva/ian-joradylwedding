export function generateGoogleCalendarUrl(): string {
  const title = "Ian & Joradyl's Wedding";
  const dates = "20270206T053000Z/20270206T123000Z";
  const location =
    "The Transfiguration of Christ Parish, M.L. Quezon Street Extension, Brgy. San Roque, Antipolo City, Philippines";
  const details =
    "We are delighted to celebrate our wedding day with you!\n\n" +
    "• Ceremony: 1:30 PM (Kindly arrive by 1:00 PM) at The Transfiguration of Christ Parish, Antipolo City\n" +
    "• Reception: Flor's Garden, Sitio Tanza 2, Brgy. San Jose, Antipolo City\n" +
    "• Attire Guide: Formal / Semi-Formal Attire in solid shades of sage green (Sage Green, Eucalyptus, Soft Mint, Olive Moss; no floral prints)";

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates,
    details,
    location,
    ctz: "Asia/Manila"
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(): void {
  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ian and Joradyl//Wedding Celebration//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:ian-joradyl-wedding-20270206@wedding.com",
    "DTSTAMP:20261214T000000Z",
    "DTSTART:20270206T053000Z",
    "DTEND:20270206T123000Z",
    "SUMMARY:Ian & Joradyl's Wedding",
    "DESCRIPTION:Ceremony at The Transfiguration of Christ Parish (1:30 PM), followed by reception at Flor's Garden Antipolo. Formal / Semi-Formal attire in solid shades of sage green.",
    "LOCATION:The Transfiguration of Christ Parish, M.L. Quezon Street Extension, Brgy. San Roque, Antipolo City, Philippines",
    "STATUS:CONFIRMED",
    "SEQUENCE:0",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const link = document.createElement("a");
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute("download", "Ian-and-Joradyl-Wedding.ics");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
