export type Language =
  | "Spanish"
  | "Mandarin"
  | "Vietnamese"
  | "Arabic"
  | "Haitian Creole"
  | "Russian";

export type EncounterType = "Triage" | "Bedside" | "Discharge" | "Med Rec";

export type TranscriptLine = {
  id: string;
  timestamp: string;
  speaker: "clinician" | "patient" | "system";
  original: string;
  translated: string;
  clarityFlag?: {
    term: string;
    chosenMeaning: string;
    candidates: string[];
  };
};

export type Encounter = {
  id: string;
  room: string;
  patient: {
    name: string;
    mrn: string;
    language: Language;
  };
  encounterType: EncounterType;
  arrivedAt: string;
  status: "waiting" | "active" | "completed";
};

export type Session = {
  id: string;
  startedAt: string;
  endedAt: string;
  durationSec: number;
  patient: {
    name: string;
    mrn: string;
    language: Language;
  };
  clinician: {
    name: string;
    role: string;
  };
  encounterType: EncounterType;
  exchanges: number;
  clarityFlags: number;
  humanInterpreterMin: number;
  outcome: "saved" | "discarded";
  hash: string;
  transcript: TranscriptLine[];
};
