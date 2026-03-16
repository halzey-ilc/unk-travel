"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { Calendar } from "@/components/Calendar";
import { WhatsAppButton } from "@/components/WhatsAppButton";

type Props = {
  slug: string;
  settingsPhone: string;
  locale: Locale;
  tourTitle: string;
};

export function ClientDatePicker({ slug, settingsPhone, locale, tourTitle }: Props) {
  const [pickedDate, setPickedDate] = useState<string | undefined>(undefined);
  const [people, setPeople] = useState<number>(2);

  const canWhatsApp = useMemo(() => Boolean(settingsPhone), [settingsPhone]);

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <Calendar slug={slug} onPick={(date) => setPickedDate(date)} />

      <label style={{ display: "grid", gap: 6 }}>
        <span className="small-muted">Number of travelers</span>
        <input
          type="number"
          min={1}
          value={people}
          onChange={(event) => setPeople(Number(event.target.value))}
          style={{
            minHeight: 46,
            borderRadius: 14,
            border: "1px solid #d1d5db",
            padding: "0 14px",
            fontSize: 15
          }}
        />
      </label>

      {pickedDate ? (
        <div
          style={{
            padding: 12,
            borderRadius: 14,
            background: "#f0fdfa",
            border: "1px solid #99f6e4",
            fontSize: 14
          }}
        >
          Selected date: <strong>{pickedDate}</strong>
        </div>
      ) : null}

      <WhatsAppButton
        phone={settingsPhone}
        locale={locale}
        tourTitle={tourTitle}
        date={pickedDate}
        people={people}
      />

      {!canWhatsApp ? (
        <div className="small-muted">
          Configure WhatsApp phone in Django Admin → Site settings.
        </div>
      ) : null}
    </div>
  );
}