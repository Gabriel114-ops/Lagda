import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Check, ChevronDown, Clock, Users } from "lucide-react";

import {
  formatCurrentTime,
  formatShortDate,
  generateTimeSlotsForDay,
  getDateForDay,
  type DynamicTimeSlot,
  type SlotDay,
} from "@/lib/slots";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const INITIAL_VISIBLE_COUNT = 8;

interface SlotPickerProps {
  officeId: string;
  officeName: string;
  selectedSlot: DynamicTimeSlot | null;
  onSelectSlot: (slot: DynamicTimeSlot | null) => void;
  getRemainingSlots: (officeId: string, slot: DynamicTimeSlot) => number;
  initialDay?: SlotDay;
  currentSlotId?: string;
}

export function SlotPicker({
  officeId,
  officeName,
  selectedSlot,
  onSelectSlot,
  getRemainingSlots,
  initialDay,
  currentSlotId,
}: SlotPickerProps) {
  const [now, setNow] = useState(() => new Date());

  // Keep clock synced every 30s so past slots drop off automatically
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const todaySlots = useMemo(
    () => generateTimeSlotsForDay(officeId, "today", now),
    [officeId, now]
  );
  const tomorrowSlots = useMemo(
    () => generateTimeSlotsForDay(officeId, "tomorrow", now),
    [officeId, now]
  );

  // Default to tomorrow if today has no remaining slots
  const [selectedDay, setSelectedDay] = useState<SlotDay>(() => {
    if (initialDay) return initialDay;
    return todaySlots.length > 0 ? "today" : "tomorrow";
  });
  const [showAll, setShowAll] = useState(false);

  const slots = selectedDay === "today" ? todaySlots : tomorrowSlots;
  const visibleSlots = showAll ? slots : slots.slice(0, INITIAL_VISIBLE_COUNT);
  const hiddenCount = Math.max(0, slots.length - INITIAL_VISIBLE_COUNT);

  const todayShort = formatShortDate(getDateForDay("today", now));
  const tomorrowShort = formatShortDate(getDateForDay("tomorrow", now));

  const handleDayChange = (day: SlotDay) => {
    if (day === selectedDay) return;
    setSelectedDay(day);
    setShowAll(false);
    // Clear selection if switching days so the user explicitly picks a slot for that day
    if (selectedSlot && selectedSlot.dateKey !== (day === "today" ? todaySlots[0]?.dateKey : tomorrowSlots[0]?.dateKey)) {
      onSelectSlot(null);
    }
  };

  // Drop selected slot if real time passes its start on "today"
  useEffect(() => {
    if (
      selectedDay === "today" &&
      selectedSlot &&
      selectedSlot.id !== currentSlotId &&
      !todaySlots.some((s) => s.id === selectedSlot.id)
    ) {
      onSelectSlot(null);
    }
  }, [selectedDay, selectedSlot, currentSlotId, todaySlots, onSelectSlot]);

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <p className="text-xs font-medium text-[#64748b]">
          Choose your time slot for{" "}
          <strong className="font-bold text-[#0f172a]">{officeName}</strong> :
        </p>

        {/* Subtle real-time clock indicator */}
        <p className="inline-flex items-center gap-1.5 rounded-full bg-[#f1f5f9] px-2.5 py-1 text-[11px] font-medium text-[#475569]">
          <Clock className="h-3 w-3 text-lagda-blue" />
          Current time: <strong className="text-[#0f172a]">{formatCurrentTime(now)}</strong>
        </p>
      </div>

      {/* Minimalist Today / Tomorrow segmented toggle */}
      <div
        role="tablist"
        aria-label="Choose appointment day"
        className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[#f1f5f9] p-1.5"
      >
        {(
          [
            { key: "today" as const, title: "Today", sub: todayShort, count: todaySlots.length },
            { key: "tomorrow" as const, title: "Tomorrow", sub: tomorrowShort, count: tomorrowSlots.length },
          ]
        ).map((tab) => {
          const active = selectedDay === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleDayChange(tab.key)}
              className={cn(
                "flex flex-col items-center justify-center rounded-xl px-3 py-2 text-center transition-all cursor-pointer",
                active
                  ? "bg-white text-[#0f172a] shadow-sm"
                  : "text-[#64748b] hover:text-[#334155]"
              )}
            >
              <span className={cn("text-sm font-bold", active && "text-lagda-blue")}>
                {tab.title}
              </span>
              <span className="mt-0.5 text-[11px] font-medium text-[#94a3b8]">
                {tab.sub} · {tab.count === 0 ? "Closed" : `${tab.count} times`}
              </span>
            </button>
          );
        })}
      </div>

      {/* Slot list or closed state */}
      {slots.length === 0 ? (
        <Card className="px-5 py-8 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-lagda-blue-soft text-lagda-blue">
            <CalendarDays className="h-5 w-5" />
          </div>
          <p className="mt-3 text-sm font-bold text-[#0f172a]">
            No remaining slots for today
          </p>
          <p className="mx-auto mt-1 max-w-xs text-xs text-[#64748b]">
            Office hours are 8:00 AM – 5:00 PM (excluding 1:00 – 2:00 PM lunch
            break). Book a slot for tomorrow instead.
          </p>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => handleDayChange("tomorrow")}
            className="mt-4"
          >
            Switch to Tomorrow
          </Button>
        </Card>
      ) : (
        <div className="space-y-2.5">
          <div
            className="space-y-2.5"
            role="radiogroup"
            aria-label={`Available time slots for ${selectedDay}`}
          >
            {visibleSlots.map((slot) => {
              const remaining = getRemainingSlots(officeId, slot);
              const selected = selectedSlot?.id === slot.id;
              const isCurrent = slot.id === currentSlotId;
              const full = !isCurrent && remaining <= 0;

              return (
                <button
                  key={slot.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  disabled={full}
                  onClick={() => onSelectSlot(slot)}
                  className="w-full rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagda-blue focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                >
                  <Card
                    className={cn(
                      "flex items-center justify-between gap-3 px-4 py-3.5 transition-all",
                      selected
                        ? "border-lagda-blue bg-lagda-blue-soft/60 ring-1 ring-lagda-blue"
                        : "hover:border-lagda-blue/35 hover:bg-[#fcfdff]"
                    )}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors",
                          selected
                            ? "bg-lagda-blue text-white"
                            : "bg-[#f1f5f9] text-[#475569]"
                        )}
                      >
                        <Clock className="h-4 w-4 stroke-[2.2]" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-[15px] font-bold tracking-tight text-[#0f172a]">
                            {slot.label}
                          </p>
                          {isCurrent && (
                            <Badge variant="secondary">Current</Badge>
                          )}
                        </div>
                        <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-lagda-blue">
                          <Users className="h-3 w-3" />
                          {full
                            ? "No slots left"
                            : `${remaining} available slots left`}
                        </p>
                      </div>
                    </div>

                    <span
                      className={cn(
                        "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                        selected
                          ? "border-lagda-blue bg-lagda-blue text-white"
                          : "border-[#cbd5e1] bg-white"
                      )}
                    >
                      {selected && <Check className="h-3 w-3 stroke-[3]" />}
                    </span>
                  </Card>
                </button>
              );
            })}
          </div>

          {hiddenCount > 0 && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setShowAll((prev) => !prev)}
              className="w-full gap-1.5 text-xs font-semibold text-lagda-blue hover:bg-lagda-blue-soft/60"
            >
              <span>
                {showAll
                  ? "Show fewer time slots"
                  : `Show more times (+${hiddenCount})`}
              </span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform",
                  showAll && "rotate-180"
                )}
              />
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
