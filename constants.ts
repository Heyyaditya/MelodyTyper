import { DepartmentGroup } from './types';

export const KEY_TO_NOTE: Record<string, string> = {
  // Lower Octave (3)
  'z': 'C3',
  's': 'C#3',
  'x': 'D3',
  'd': 'D#3',
  'c': 'E3',
  'v': 'F3',
  'g': 'F#3',
  'b': 'G3',
  'h': 'G#3',
  'n': 'A3',
  'j': 'A#3',
  'm': 'B3',

  // Middle Octave (4)
  'q': 'C4',
  '2': 'C#4',
  'w': 'D4',
  '3': 'D#4',
  'e': 'E4',
  'r': 'F4',
  '5': 'F#4',
  't': 'G4',
  '6': 'G#4',
  'y': 'A4',
  '7': 'A#4',
  'u': 'B4',

  // Upper Octave (5) - Partial
  'i': 'C5',
  '9': 'C#5',
  'o': 'D5',
  '0': 'D#5',
  'p': 'E5',
};

// Reverse mapping for display
export const NOTE_TO_KEY: Record<string, string> = Object.entries(KEY_TO_NOTE).reduce((acc, [key, note]) => {
  acc[note] = key;
  return acc;
}, {} as Record<string, string>);

// Frequency Map (Equal Temperament)
export const getFrequency = (note: string): number => {
  const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const octave = parseInt(note.slice(-1));
  const keyNumber = notes.indexOf(note.slice(0, -1));

  if (keyNumber === -1) return 0;

  // A4 = 440Hz is the 58th key (if C0 is 1, but usually C4 is index 48+C relative to 0)
  // Let's use simple formula relative to A4 (440)
  // keyIndex from C0 (approx): octave * 12 + keyNumber
  const semitonesFromA4 = (octave * 12 + keyNumber) - 57; // 57 is A4 index (C4=48, +9=57)
  return 440 * Math.pow(2, semitonesFromA4 / 12);
};

export const DEPARTMENT_GROUPS: DepartmentGroup[] = [
  {
    category: "🏦 Economic & Financial Development",
    departments: [
      "Ministry of Finance",
      "Department of Economic Affairs",
      "Department of Revenue",
      "Department of Expenditure",
      "Department of Investment & Public Asset Management",
      "Ministry of Commerce and Industry",
      "Department for Promotion of Industry and Internal Trade (DPIIT)",
      "Department of Commerce",
      "NITI Aayog (National Institution for Transforming India)",
      "Ministry of Corporate Affairs – regulates companies and startups"
    ]
  }
];