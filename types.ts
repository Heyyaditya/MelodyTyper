export interface NoteData {
  pitch: string; // e.g., "C4", "F#5"
  startTime: number; // seconds
  duration: number; // seconds
  keyMap?: string; // The computer keyboard key assigned (e.g., "Q")
}

export interface SongAnalysis {
  melody: NoteData[];
  key: string;
  tempo: number;
}

export enum NoteColor {
  White = "bg-white text-slate-900",
  Black = "bg-slate-900 text-white border border-slate-700",
  Active = "bg-indigo-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.5)] border-indigo-400",
  Highlight = "bg-emerald-400 text-slate-900 shadow-[0_0_15px_rgba(52,211,153,0.5)]",
}

export interface DepartmentGroup {
  category: string;
  departments: string[];
}