import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { OFFICES, type CourseOption, type TimeSlot } from "@/data/offices";

export interface GeneratedTicket {
  code: string;
  officeId: string;
  officeName: string;
  courseName: string;
  courseCode: string;
  purpose: string;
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
  selectedSlot: TimeSlot | null;
}

interface QueueBookingContextValue {
  draft: BookingDraft;
  activeTicket: GeneratedTicket | null;
  tickets: GeneratedTicket[];
  slotOverrides: Record<string, Record<string, number>>;
  startOfficeFlow: (officeId: string) => void;
  setCourse: (course: CourseOption) => void;
  setPurpose: (purpose: string) => void;
  setCustomPurpose: (value: string) => void;
  setSelectedSlot: (slot: TimeSlot) => void;
  getRemainingSlots: (officeId: string, slot: TimeSlot) => number;
  confirmTicket: (params: {
    officeId: string;
    officeName: string;
    studentId: string;
  }) => GeneratedTicket | null;
  cancelTicket: (code: string) => void;
  rescheduleTicket: (code: string, newSlot: TimeSlot) => GeneratedTicket | null;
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
  const [slotOverrides, setSlotOverrides] = useState<
    Record<string, Record<string, number>>
  >({});

  const startOfficeFlow = useCallback((officeId: string) => {
    setDraft((prev) =>
      prev.officeId === officeId
        ? prev
        : { ...EMPTY_DRAFT, officeId }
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

  const setSelectedSlot = (selectedSlot: TimeSlot) => {
    setDraft((prev) => ({ ...prev, selectedSlot }));
  };

  const getRemainingSlots = (officeId: string, slot: TimeSlot) => {
    const override = slotOverrides[officeId]?.[slot.id];
    return override !== undefined ? override : slot.available;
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

    const dateLabel = new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    const qrPayload = JSON.stringify({
      code,
      studentId,
      office: officeName,
      course: draft.course.code,
      purpose: finalPurpose,
      date: dateLabel,
      timeSlot: draft.selectedSlot.label,
    });

    const ticket: GeneratedTicket = {
      code,
      officeId,
      officeName,
      courseName: draft.course.name,
      courseCode: draft.course.code,
      purpose: finalPurpose,
      dateLabel,
      slotId: draft.selectedSlot.id,
      timeSlot: draft.selectedSlot.label,
      studentId,
      qrPayload,
    };

    const currentRemaining = getRemainingSlots(officeId, draft.selectedSlot);
    setSlotOverrides((prev) => ({
      ...prev,
      [officeId]: {
        ...(prev[officeId] ?? {}),
        [draft.selectedSlot!.id]: Math.max(0, currentRemaining - 1),
      },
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

    const office = OFFICES.find((item) => item.id === target.officeId);
    const matchedSlot = office?.timeSlots.find(
      (slot) => slot.id === target.slotId || slot.label === target.timeSlot
    );

    if (office && matchedSlot) {
      const currentRemaining = getRemainingSlots(office.id, matchedSlot);
      setSlotOverrides((prev) => ({
        ...prev,
        [office.id]: {
          ...(prev[office.id] ?? {}),
          [matchedSlot.id]: Math.min(matchedSlot.available, currentRemaining + 1),
        },
      }));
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
    newSlot: TimeSlot
  ): GeneratedTicket | null => {
    const target = tickets.find((item) => item.code === code);
    if (!target) return null;

    const office = OFFICES.find((item) => item.id === target.officeId);
    const oldSlot = office?.timeSlots.find(
      (slot) => slot.id === target.slotId || slot.label === target.timeSlot
    );

    if (office && oldSlot?.id !== newSlot.id) {
      setSlotOverrides((prev) => {
        const officeOverrides = { ...(prev[office.id] ?? {}) };
        if (oldSlot) {
          const oldRemaining =
            officeOverrides[oldSlot.id] !== undefined
              ? officeOverrides[oldSlot.id]
              : oldSlot.available;
          officeOverrides[oldSlot.id] = Math.min(
            oldSlot.available,
            oldRemaining + 1
          );
        }
        const newRemaining =
          officeOverrides[newSlot.id] !== undefined
            ? officeOverrides[newSlot.id]
            : newSlot.available;
        officeOverrides[newSlot.id] = Math.max(0, newRemaining - 1);

        return {
          ...prev,
          [office.id]: officeOverrides,
        };
      });
    }

    const updatedTicket: GeneratedTicket = {
      ...target,
      slotId: newSlot.id,
      timeSlot: newSlot.label,
      qrPayload: JSON.stringify({
        code: target.code,
        studentId: target.studentId,
        office: target.officeName,
        course: target.courseCode,
        purpose: target.purpose,
        date: target.dateLabel,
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
