export interface TimeSlot {
  id: string;
  label: string;
  available: number;
}

export interface CourseOption {
  code: string;
  name: string;
}

export interface OfficeInfo {
  id: string;
  name: string;
  shortTag: string;
  unavailableLabel: string;
  officeHours: string;
  location: string;
  description: string;
  requirements: string[];
  timeSlots: TimeSlot[];
}

export const COURSE_OPTIONS: CourseOption[] = [
  { code: "BSCS", name: "Bachelor of Science in Computer Science" },
  { code: "BSCE", name: "Bachelor of Science in Civil Engineering" },
  { code: "BSN", name: "Bachelor of Science in Nursing" },
];

export const PURPOSE_OPTIONS: string[] = [
  "Clearance Purposes",
  "Inquiries",
  "Others, please specify",
];

export const OFFICES: OfficeInfo[] = [
  {
    id: "testing-and-wellness",
    name: "Testing and Wellness Center",
    shortTag: "GUIDANCE & WELLNESS",
    unavailableLabel: "Not available: 1:00 - 2:00PM",
    officeHours: "8:00 AM – 5:00 PM (Mon–Fri)",
    location: "Main Building, Ground Floor",
    description:
      "Counseling, psychological testing, student wellness programs, and clearance signing.",
    requirements: [
      "Must have completed the evaluation",
      "Must have completed the google form attendance",
      "Must have completed the student inventory form",
    ],
    timeSlots: [
      { id: "slot-1", label: "8:00 AM - 8:05AM", available: 12 },
      { id: "slot-2", label: "8:05 AM - 8:10AM", available: 15 },
      { id: "slot-3", label: "8:10 AM - 8:15AM", available: 13 },
      { id: "slot-4", label: "8:15 AM - 8:20AM", available: 6 },
    ],
  },
  {
    id: "clinic",
    name: "Clinic",
    shortTag: "HEALTH SERVICES",
    unavailableLabel: "Not available: 1:00 - 2:00PM",
    officeHours: "7:30 AM – 5:00 PM (Mon–Fri)",
    location: "Student Services Wing, Room 102",
    description:
      "First aid, medical consultations, health certificates, and student medical clearance.",
    requirements: [
      "Must bring your valid school ID",
      "Must have accomplished the health declaration form",
      "Must present medical certificate (if follow-up)",
    ],
    timeSlots: [
      { id: "slot-1", label: "8:00 AM - 8:05AM", available: 10 },
      { id: "slot-2", label: "8:05 AM - 8:10AM", available: 14 },
      { id: "slot-3", label: "8:10 AM - 8:15AM", available: 11 },
      { id: "slot-4", label: "8:15 AM - 8:20AM", available: 5 },
    ],
  },
  {
    id: "registrar",
    name: "Registrar",
    shortTag: "ACADEMIC RECORDS",
    unavailableLabel: "Not available: 1:00 - 2:00PM",
    officeHours: "8:00 AM – 5:00 PM (Mon–Fri)",
    location: "Administration Building, Window 1–3",
    description:
      "Transcript requests, enrollment verification, diploma releasing, and academic clearance.",
    requirements: [
      "Must bring your valid school ID and assessment form",
      "Must have settled pending departmental clearances",
      "Must bring official receipt (for document requests)",
    ],
    timeSlots: [
      { id: "slot-1", label: "8:00 AM - 8:05AM", available: 8 },
      { id: "slot-2", label: "8:05 AM - 8:10AM", available: 12 },
      { id: "slot-3", label: "8:10 AM - 8:15AM", available: 9 },
      { id: "slot-4", label: "8:15 AM - 8:20AM", available: 4 },
    ],
  },
];
