import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import type { CourseOption } from "@/data/offices";
import type { DynamicTimeSlot } from "@/lib/slots";

export interface GeneratedTicket {
  code: string;
  officeId: string;
  officeName: string;
  courseName: string;
  courseCode: string;
  purpose: string;
  dateKey?: string;
  dateLabel: string;
  slotId?: string;
  timeSlot: string;
  studentId: string;
  qrPayload: string;
}

interface BookingDraft {
  officeId: string | null;
  course: CourseOption | null;
  purpose: string;
  customPurpose: string;
  selectedSlot: DynamicTimeSlot | null;
}

interface QueueBookingContextValue {
  draft: BookingDraft;
  activeTicket: GeneratedTicket | null;
  tickets: GeneratedTicket[];
  slotOverrides: Record<string, number>;
  startOfficeFlow: (officeId: string) => void;
  setCourse: (course: CourseOption) => void;
  setPurpose: (purpose: string) => void;
  setCustomPurpose: (value: string) => void;
  setSelectedSlot: (slot: DynamicTimeSlot | null) => void;
  getRemainingSlots: (officeId: string, slot: DynamicTimeSlot) => number;
  confirmTicket: (params: {
    officeId: string;
    officeName: string;
    studentId: string;
  }) => GeneratedTicket | null;
  cancelTicket: (code: string) => void;
  rescheduleTicket: (
    code: string,
    newSlot: DynamicTimeSlot
  ) => GeneratedTicket | null;
  resetDraft: () => void;
}

const TICKETS_STORAGE_KEY = "lagda_qpass_tickets";

const EMPTY_DRAFT: BookingDraft = {
  officeId: null,
  course: null,
  purpose: "",
  customPurpose: "",
  selectedSlot: null,
};

function makeOverrideKey(officeId: string, slotId: string): string {
  return `${officeId}::${slotId}`;
}

function generateUniqueCode(existingCodes: Set<string>): string {
  // Excludes easily confused characters (0, O, 1, I)
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  let attempts = 0;

  do {
    code = "";
    for (let i = 0; i < 5; i += 1) {
      const idx = Math.floor(Math.random() * alphabet.length);
      code += alphabet[idx];
    }
    attempts += 1;
  } while (existingCodes.has(code) && attempts < 100);

  return code;
}

function loadTickets(): GeneratedTicket[] {
  try {
    const raw = localStorage.getItem(TICKETS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as GeneratedTicket[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const QueueBookingContext = createContext<QueueBookingContextValue | null>(null);

export function QueueBookingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<BookingDraft>(EMPTY_DRAFT);
  const [tickets, setTickets] = useState<GeneratedTicket[]>(loadTickets);
  const [activeTicket, setActiveTicket] = useState<GeneratedTicket | null>(null);
  const [slotOverrides, setSlotOverrides] = useState<Record<string, number>>({});

  const startOfficeFlow = useCallback((officeId: string) => {
    setDraft((prev) =>
      prev.officeId === officeId ? prev : { ...EMPTY_DRAFT, officeId }
    );
  }, []);

  const setCourse = (course: CourseOption) => {
    setDraft((prev) => ({ ...prev, course }));
  };

  const setPurpose = (purpose: string) => {
    setDraft((prev) => ({
      ...prev,
      purpose,
      customPurpose: purpose === "Others, please specify" ? prev.customPurpose : "",
    }));
  };

  const setCustomPurpose = (customPurpose: string) => {
    setDraft((prev) => ({ ...prev, customPurpose }));
  };

  const setSelectedSlot = (selectedSlot: DynamicTimeSlot | null) => {
    setDraft((prev) => ({ ...prev, selectedSlot }));
  };

  const getRemainingSlots = (officeId: string, slot: DynamicTimeSlot) => {
    const key = makeOverrideKey(officeId, slot.id);
    return slotOverrides[key] !== undefined
      ? slotOverrides[key]
      : slot.available;
  };

  const confirmTicket = ({
    officeId,
    officeName,
    studentId,
  }: {
    officeId: string;
    officeName: string;
    studentId: string;
  }): GeneratedTicket | null => {
    if (!draft.course || !draft.purpose || !draft.selectedSlot) {
      return null;
    }

    const finalPurpose =
      draft.purpose === "Others, please specify"
        ? draft.customPurpose.trim() || "Others"
        : draft.purpose === "Clearance Purposes"
          ? "Clearance Signing"
          : draft.purpose;

    const existingCodes = new Set(tickets.map((t) => t.code));
    const code = generateUniqueCode(existingCodes);
    const chosen = draft.selectedSlot;

    const qrPayload = JSON.stringify({
      code,
      studentId,
      office: officeName,
      course: draft.course.code,
      purpose: finalPurpose,
      date: chosen.dateLabel,
      timeSlot: chosen.label,
    });

    const ticket: GeneratedTicket = {
      code,
      officeId,
      officeName,
      courseName: draft.course.name,
      courseCode: draft.course.code,
      purpose: finalPurpose,
      dateKey: chosen.dateKey,
      dateLabel: chosen.dateLabel,
      slotId: chosen.id,
      timeSlot: chosen.label,
      studentId,
      qrPayload,
    };

    const key = makeOverrideKey(officeId, chosen.id);
    const currentRemaining =
      slotOverrides[key] !== undefined ? slotOverrides[key] : chosen.available;
    setSlotOverrides((prev) => ({
      ...prev,
      [key]: Math.max(0, currentRemaining - 1),
    }));

    const nextTickets = [ticket, ...tickets];
    setTickets(nextTickets);
    setActiveTicket(ticket);

    try {
      localStorage.setItem(TICKETS_STORAGE_KEY, JSON.stringify(nextTickets));
    } catch {
      // Ignore storage errors
    }

    return ticket;
  };

  const cancelTicket = (code: string) => {
    const target = tickets.find((item) => item.code === code);
    if (!target) return;

    if (target.slotId) {
      const key = makeOverrideKey(target.officeId, target.slotId);
      setSlotOverrides((prev) => {
        if (prev[key] === undefined) return prev;
        return { ...prev, [key]: prev[key] + 1 };
      });
    }

    const nextTickets = tickets.filter((item) => item.code !== code);
    setTickets(nextTickets);
    setActiveTicket((prev) => (prev?.code === code ? null : prev));

    try {
      localStorage.setItem(TICKETS_STORAGE_KEY, JSON.stringify(nextTickets));
    } catch {
      // Ignore storage errors
    }
  };

  const rescheduleTicket = (
    code: string,
    newSlot: DynamicTimeSlot
  ): GeneratedTicket | null => {
    const target = tickets.find((item) => item.code === code);
    if (!target) return null;

    if (target.slotId !== newSlot.id) {
      setSlotOverrides((prev) => {
        const next = { ...prev };
        if (target.slotId) {
          const oldKey = makeOverrideKey(target.officeId, target.slotId);
          if (next[oldKey] !== undefined) {
            next[oldKey] = next[oldKey] + 1;
          }
        }
        const newKey = makeOverrideKey(target.officeId, newSlot.id);
        const currentRemaining =
          next[newKey] !== undefined ? next[newKey] : newSlot.available;
        next[newKey] = Math.max(0, currentRemaining - 1);
        return next;
      });
    }

    const updatedTicket: GeneratedTicket = {
      ...target,
      dateKey: newSlot.dateKey,
      dateLabel: newSlot.dateLabel,
      slotId: newSlot.id,
      timeSlot: newSlot.label,
      qrPayload: JSON.stringify({
        code: target.code,
        studentId: target.studentId,
        office: target.officeName,
        course: target.courseCode,
        purpose: target.purpose,
        date: newSlot.dateLabel,
        timeSlot: newSlot.label,
      }),
    };

    const nextTickets = tickets.map((item) =>
      item.code === code ? updatedTicket : item
    );
    setTickets(nextTickets);
    setActiveTicket((prev) => (prev?.code === code ? updatedTicket : prev));

    try {
      localStorage.setItem(TICKETS_STORAGE_KEY, JSON.stringify(nextTickets));
    } catch {
      // Ignore storage errors
    }

    return updatedTicket;
  };

  const resetDraft = () => {
    setDraft(EMPTY_DRAFT);
    setActiveTicket(null);
  };

  return (
    <QueueBookingContext.Provider
      value={{
        draft,
        activeTicket,
        tickets,
        slotOverrides,
        startOfficeFlow,
        setCourse,
        setPurpose,
        setCustomPurpose,
        setSelectedSlot,
        getRemainingSlots,
        confirmTicket,
        cancelTicket,
        rescheduleTicket,
        resetDraft,
      }}
    >
      {children}
    </QueueBookingContext.Provider>
  );
}

export function useQueueBooking() {
  const ctx = useContext(QueueBookingContext);
  if (!ctx) {
    throw new Error("useQueueBooking must be used within a QueueBookingProvider");
  }
  return ctx;
}
