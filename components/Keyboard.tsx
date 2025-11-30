import React, { useEffect, useState, useCallback } from 'react';
import { KEY_TO_NOTE, NOTE_TO_KEY } from '../constants';
import { PianoKey } from './PianoKey';
import { audioService } from '../services/audioService';

interface KeyboardProps {
  highlightNote?: string | null; // Note to highlight (from song)
  onNotePlayed?: (note: string) => void;
}

export const Keyboard: React.FC<KeyboardProps> = ({ highlightNote, onNotePlayed }) => {
  const [activeNotes, setActiveNotes] = useState<Set<string>>(new Set());

  const playNote = useCallback((note: string) => {
    audioService.playNote(note);
    if (onNotePlayed) onNotePlayed(note);
    
    setActiveNotes(prev => {
      const newSet = new Set(prev);
      newSet.add(note);
      return newSet;
    });

    // Remove active state after a short delay for visual feedback
    setTimeout(() => {
      setActiveNotes(prev => {
        const newSet = new Set(prev);
        newSet.delete(note);
        return newSet;
      });
    }, 200);
  }, [onNotePlayed]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.repeat) return;
    const key = e.key.toLowerCase();
    const note = KEY_TO_NOTE[key];
    if (note) {
      playNote(note);
    }
  }, [playNote]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Order keys for rendering. We need to interleave black/white keys correctly visually.
  // Standard piano layout: C, C#, D, D#, E, F, F#, G, G#, A, A#, B
  const octaves = [3, 4, 5];
  const notesOrder = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

  const renderOctave = (octave: number) => {
    return notesOrder.map((n) => {
      const fullNote = `${n}${octave}`;
      const mappedKey = NOTE_TO_KEY[fullNote];
      if (!mappedKey) return null; // Skip if no key mapped (e.g., extremely high notes)

      return (
        <PianoKey
          key={fullNote}
          note={fullNote}
          keyboardKey={mappedKey}
          isActive={activeNotes.has(fullNote)}
          isNext={highlightNote === fullNote}
          onClick={playNote}
        />
      );
    });
  };

  return (
    <div className="flex justify-center items-start p-4 bg-slate-800 rounded-xl shadow-2xl overflow-x-auto">
      {octaves.map(oct => renderOctave(oct))}
    </div>
  );
};