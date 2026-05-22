import {
  addMinutes,
  format,
  isAfter,
  isBefore,
  parseISO,
  setHours,
  setMinutes,
} from "date-fns";
import { fromZonedTime, toZonedTime } from "date-fns-tz";

const TZ = "Europe/Rome";
const DEFAULT_BUFFER = 15;

export type TimeSlot = {
  startsAt: string; // ISO UTC
  endsAt: string;   // ISO UTC
  label: string;    // HH:mm in Europe/Rome
};

type WindowEntry = {
  startTime: string; // "HH:MM"
  endTime: string;
};

type ExistingAppointment = {
  starts_at: string;
  ends_at: string;
};

function timeToMinutes(t: string): number {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

export function generateSlots(params: {
  date: string; // YYYY-MM-DD
  durationMinutes: number;
  bufferMinutes?: number;
  window: WindowEntry | null;
  existingAppointments: ExistingAppointment[];
}): TimeSlot[] {
  const {
    date,
    durationMinutes,
    bufferMinutes = DEFAULT_BUFFER,
    window,
    existingAppointments,
  } = params;

  if (!window) return [];

  const slots: TimeSlot[] = [];
  const step = durationMinutes + bufferMinutes;

  const [year, month, day] = date.split("-").map(Number);
  const startMinutes = timeToMinutes(window.startTime);
  const endMinutes = timeToMinutes(window.endTime);

  const nowUtc = new Date();

  let cursor = startMinutes;
  while (cursor + durationMinutes <= endMinutes) {
    const startH = Math.floor(cursor / 60);
    const startM = cursor % 60;
    const endH = Math.floor((cursor + durationMinutes) / 60);
    const endM = (cursor + durationMinutes) % 60;

    // Build UTC dates from Rome local time
    const localStart = new Date(year, month - 1, day, startH, startM, 0);
    const localEnd = new Date(year, month - 1, day, endH, endM, 0);
    const utcStart = fromZonedTime(localStart, TZ);
    const utcEnd = fromZonedTime(localEnd, TZ);

    // Drop past slots
    if (!isAfter(utcStart, nowUtc)) {
      cursor += step;
      continue;
    }

    // Drop overlapping slots
    const overlaps = existingAppointments.some((appt) => {
      const apptStart = parseISO(appt.starts_at);
      const apptEnd = parseISO(appt.ends_at);
      return isBefore(utcStart, apptEnd) && isAfter(utcEnd, apptStart);
    });

    if (!overlaps) {
      const romeStart = toZonedTime(utcStart, TZ);
      slots.push({
        startsAt: utcStart.toISOString(),
        endsAt: utcEnd.toISOString(),
        label: format(romeStart, "HH:mm"),
      });
    }

    cursor += step;
  }

  return slots;
}
