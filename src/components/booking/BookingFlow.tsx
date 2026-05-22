"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DateTimePicker } from "./DateTimePicker";
import { DetailsForm } from "./DetailsForm";

export type Service = {
  id: string;
  slug: string;
  name: string;
  duration_minutes: number;
  description: string;
  meeting_types: string[];
  price_hint: string | null;
};

type Step = 1 | 2;

export function BookingFlow({ services }: { services: Service[] }) {
  const router = useRouter();

  const [step, setStep] = useState<Step>(1);
  const [selectedSlot, setSelectedSlot] = useState<{
    startsAt: string;
    label: string;
  } | null>(null);

  const handleSlotSelect = (slot: { startsAt: string; label: string }) => {
    setSelectedSlot(slot);
    setStep(2);
  };

  const handleBookingComplete = (appointmentId: string) => {
    router.push(`/prenota/conferma?id=${appointmentId}`);
  };

  const stepLabels: Record<Step, string> = {
    1: "Data e orario",
    2: "I tuoi dati",
  };

  return (
    <div>
      {/* Step indicator */}
      <div className="flex items-center gap-3 mb-12">
        {([1, 2] as Step[]).map((s) => (
          <div key={s} className="flex items-center">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0 transition-colors"
              style={{
                backgroundColor:
                  step >= s ? "var(--color-primary)" : "var(--color-border)",
                color:
                  step >= s
                    ? "var(--color-ink-inverse)"
                    : "var(--color-ink-soft)",
              }}
            >
              {s}
            </div>
            <span
              className="hidden sm:block ml-2 text-xs"
              style={{
                color:
                  step === s ? "var(--color-ink)" : "var(--color-ink-soft)",
                fontWeight: step === s ? "600" : "400",
              }}
            >
              {stepLabels[s]}
            </span>
            {s < 2 && (
              <div
                className="w-8 sm:w-16 h-px mx-3 transition-colors"
                style={{
                  backgroundColor:
                    step > s ? "var(--color-primary)" : "var(--color-border)",
                }}
              />
            )}
          </div>
        ))}
      </div>

      {step === 1 && <DateTimePicker onSelect={handleSlotSelect} />}
      {step === 2 && selectedSlot && (
        <DetailsForm
          services={services}
          slot={selectedSlot}
          onComplete={handleBookingComplete}
          onBack={() => setStep(1)}
        />
      )}
    </div>
  );
}
