import React from 'react';
import { NoteColor } from '../types';

interface PianoKeyProps {
  note: string;
  keyboardKey: string;
  isActive: boolean;
  isNext: boolean; // Is this the next note to play in the song?
  onClick: (note: string) => void;
}

export const PianoKey: React.FC<PianoKeyProps> = ({ note, keyboardKey, isActive, isNext, onClick }) => {
  const isSharp = note.includes('#');
  
  // Base style
  let baseClasses = "relative flex flex-col items-center justify-end pb-2 rounded-b-md user-select-none transition-all duration-100 cursor-pointer";
  let sizeClasses = isSharp ? "w-8 h-24 -mx-4 z-10" : "w-12 h-36 z-0 border-t border-r border-l border-slate-300";
  
  // Color logic
  let colorClass = isSharp ? NoteColor.Black : NoteColor.White;
  
  if (isActive) {
    colorClass = NoteColor.Active;
  } else if (isNext) {
    colorClass = NoteColor.Highlight;
  }

  return (
    <div
      className={`${baseClasses} ${sizeClasses} ${colorClass}`}
      onMouseDown={() => onClick(note)}
    >
      <span className="text-xs font-bold mb-1 opacity-70">{note}</span>
      <span className="text-sm font-extrabold uppercase border border-current rounded px-1 min-w-[1.25rem] text-center">
        {keyboardKey}
      </span>
    </div>
  );
};