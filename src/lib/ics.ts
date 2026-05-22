import { format } from "date-fns";

function icsDate(date: Date): string {
  return format(date, "yyyyMMdd'T'HHmmss'Z'");
}

export function generateIcs(params: {
  uid: string;
  summary: string;
  description: string;
  startsAt: Date;
  endsAt: Date;
  organizerEmail: string;
  organizerName: string;
}): string {
  const { uid, summary, description, startsAt, endsAt, organizerEmail, organizerName } = params;
  const now = icsDate(new Date());
  const start = icsDate(startsAt);
  const end = icsDate(endsAt);

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//PraticaMente//Booking//IT",
    "CALSCALE:GREGORIAN",
    "METHOD:REQUEST",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${now}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description.replace(/\n/g, "\\n")}`,
    `ORGANIZER;CN=${organizerName}:mailto:${organizerEmail}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
