"use client";

import { useEffect, useMemo, useState } from "react";
import { getAvailability } from "@/lib/api";

type Props = {
  slug: string;
  onPick: (isoDate: string) => void;
};

function toISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function endOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

export function Calendar({ slug, onPick }: Props) {
  const [cursor, setCursor] = useState<Date>(() => new Date());
  const [availability, setAvailability] = useState<Record<string, boolean>>({});
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const range = useMemo(() => {
    const from = startOfMonth(cursor);
    const to = endOfMonth(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1));
    return { from: toISO(from), to: toISO(to) };
  }, [cursor]);

  useEffect(() => {
    let cancelled = false;

    async function loadAvailability() {
      const data = await getAvailability(slug, range.from, range.to);
      if (cancelled) {
        return;
      }

      const map: Record<string, boolean> = {};
      for (const item of data.days) {
        map[item.date] = item.available;
      }
      setAvailability(map);
    }

    loadAvailability().catch(() => {
      setAvailability({});
    });

    return () => {
      cancelled = true;
    };
  }, [slug, range.from, range.to]);

  const month = cursor.getMonth();
  const year = cursor.getFullYear();

  const daysInMonth: Date[] = useMemo(() => {
    const start = startOfMonth(cursor);
    const end = endOfMonth(cursor);
    const days: Date[] = [];

    for (let day = new Date(start); day <= end; day.setDate(day.getDate() + 1)) {
      days.push(new Date(day));
    }

    return days;
  }, [cursor]);

  return (
    <div style={{ border: "1px solid #e5e7eb", borderRadius: 18, padding: 14, background: "#fff" }}>
      <div
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}
      >
        <button
          type="button"
          onClick={() => setCursor(new Date(year, month - 1, 1))}
          style={{
            minHeight: 40,
            padding: "0 14px",
            borderRadius: 12,
            border: "1px solid #e5e7eb",
            background: "#fff"
          }}
        >
          Prev
        </button>

        <div style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
          {cursor.toLocaleString(undefined, { month: "long" })} {year}
        </div>

        <button
          type="button"
          onClick={() => setCursor(new Date(year, month + 1, 1))}
          style={{
            minHeight: 40,
            padding: "0 14px",
            borderRadius: 12,
            border: "1px solid #e5e7eb",
            background: "#fff"
          }}
        >
          Next
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: 8,
          marginTop: 14
        }}
      >
        {daysInMonth.map((date) => {
          const iso = toISO(date);
          const isAvailable = availability[iso] === true;
          const isSelected = selectedDate === iso;

          return (
            <button
              key={iso}
              type="button"
              onClick={() => {
                if (!isAvailable) {
                  return;
                }
                setSelectedDate(iso);
                onPick(iso);
              }}
              disabled={!isAvailable}
              title={isAvailable ? "Available" : "Not available"}
              style={{
                minHeight: 44,
                borderRadius: 14,
                border: isSelected ? "1px solid #0f766e" : "1px solid #e5e7eb",
                background: isSelected ? "#ccfbf1" : "#fff",
                cursor: isAvailable ? "pointer" : "not-allowed",
                opacity: isAvailable ? 1 : 0.35,
                fontWeight: 700
              }}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>

      <div className="small-muted" style={{ marginTop: 10 }}>
        Available dates are clickable. Unavailable dates are dimmed.
      </div>
    </div>
  );
}