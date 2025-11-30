import React, { useState, useRef } from 'react';
import { Keyboard } from './components/Keyboard';
import { analyzeAudio } from './services/geminiService';
import { NoteData, SongAnalysis } from './types';
import { NOTE_TO_KEY } from './constants';
import { Upload, Music, PlayCircle, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';

const App: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<SongAnalysis | null>(null);
  const [currentNoteIndex, setCurrentNoteIndex] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  
  // Ref to track if we are "playing" the song via typing
  const scoreRef = useRef<number>(0);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Reset
    setAudioFile(file);
    setAnalysis(null);
    setCurrentNoteIndex(0);
    setError(null);
    scoreRef.current = 0;

    // Convert to Base64
    const reader = new FileReader();
    reader.onload = async () => {
      const base64String = reader.result?.toString().split(',')[1];
      if (!base64String) {
        setError("Failed to read file.");
        return;
      }

      setIsAnalyzing(true);
      try {
        const result = await analyzeAudio(base64String, file.type);
        setAnalysis(result);
      } catch (err: any) {
        setError(err.message || "Something went wrong.");
      } finally {
        setIsAnalyzing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleNotePlayed = (note: string) => {
    if (!analysis) return;

    const targetNote = analysis.melody[currentNoteIndex];
    if (!targetNote) return; // Song over

    // Simple matching logic: if the played note matches the current target, advance
    // We compare pitch. 
    if (note === targetNote.pitch) {
      setCurrentNoteIndex(prev => Math.min(prev + 1, analysis.melody.length));
      scoreRef.current += 10;
    }
  };

  const getNextNoteDisplay = () => {
    if (!analysis) return null;
    if (currentNoteIndex >= analysis.melody.length) return "Finished!";
    
    const nextNote = analysis.melody[currentNoteIndex];
    const key = NOTE_TO_KEY[nextNote.pitch];
    return {
      pitch: nextNote.pitch,
      key: key ? key.toUpperCase() : '?',
      duration: nextNote.duration
    };
  };

  const nextNote = getNextNoteDisplay();

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center p-6 pb-20">
      
      {/* Header */}
      <header className="w-full max-w-4xl flex flex-col md:flex-row justify-between items-center mb-10 border-b border-slate-700 pb-6">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-3 rounded-lg">
            <Music className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">MelodyTyper</h1>
            <p className="text-slate-400 text-sm">Convert songs to QWERTY Piano</p>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-4xl flex flex-col gap-8">
        
        {/* 1. Upload Section */}
        <section className="bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-700">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Upload className="w-5 h-5 text-indigo-400" />
            Input Song
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <label className="flex-1 w-full cursor-pointer group">
              <div className="w-full h-32 border-2 border-dashed border-slate-600 rounded-lg flex flex-col items-center justify-center gap-2 group-hover:border-indigo-500 group-hover:bg-slate-700/50 transition-all">
                <Upload className="w-8 h-8 text-slate-400 group-hover:text-indigo-400" />
                <span className="text-slate-400 text-sm font-medium">
                  {audioFile ? audioFile.name : "Click to upload MP3/WAV"}
                </span>
              </div>
              <input 
                type="file" 
                accept="audio/*" 
                className="hidden" 
                onChange={handleFileUpload} 
              />
            </label>

            {isAnalyzing && (
              <div className="flex flex-col items-center text-indigo-400 animate-pulse px-6">
                <Loader2 className="w-8 h-8 animate-spin mb-2" />
                <span className="text-sm font-semibold">Analyzing Melody...</span>
              </div>
            )}
            
            {analysis && !isAnalyzing && (
              <div className="flex flex-col items-center text-emerald-400 px-6">
                <CheckCircle2 className="w-10 h-10 mb-2" />
                <span className="text-sm font-bold">Ready to Play!</span>
                <span className="text-xs text-slate-500 mt-1">Key: {analysis.key} | {analysis.tempo} BPM</span>
              </div>
            )}

            {error && (
              <div className="flex flex-col items-center text-red-400 px-6">
                <AlertCircle className="w-8 h-8 mb-2" />
                <span className="text-sm text-center">{error}</span>
              </div>
            )}
          </div>
        </section>

        {/* 2. Gameplay / Instruction Visualizer */}
        <section className="bg-slate-800 rounded-xl p-8 shadow-2xl border border-slate-700 relative overflow-hidden min-h-[160px] flex items-center justify-center">
          {/* Background decorative elements */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50"></div>
          
          {!analysis ? (
            <div className="text-center text-slate-500">
              <PlayCircle className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>Upload a song to generate the QWERTY sheet music.</p>
            </div>
          ) : typeof nextNote === 'string' ? (
             <div className="text-3xl font-bold text-emerald-400 animate-bounce">
               Song Complete! 🎉
               <div className="text-sm text-slate-400 font-normal mt-2">Score: {scoreRef.current}</div>
               <button 
                 onClick={() => { setCurrentNoteIndex(0); scoreRef.current = 0; }}
                 className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-full text-sm hover:bg-indigo-500 transition-colors"
               >
                 Replay
               </button>
             </div>
          ) : (
            <div className="flex flex-col items-center">
              <span className="text-sm text-slate-400 uppercase tracking-widest mb-2">Next Note</span>
              <div className="flex items-end gap-2">
                <span className="text-6xl font-black text-white">{nextNote?.key}</span>
                <span className="text-2xl font-medium text-indigo-400 mb-1">({nextNote?.pitch})</span>
              </div>
              <div className="mt-4 flex gap-1">
                 {/* Progress bar visual */}
                 {analysis.melody.map((_, idx) => (
                   <div 
                    key={idx} 
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx < currentNoteIndex ? 'w-1 bg-indigo-500' : 
                      idx === currentNoteIndex ? 'w-4 bg-emerald-400' : 'w-1 bg-slate-700'
                    }`}
                   />
                 ))}
              </div>
            </div>
          )}
        </section>

        {/* 3. The Piano */}
        <section>
          <Keyboard 
            highlightNote={typeof nextNote === 'object' ? nextNote?.pitch : null}
            onNotePlayed={handleNotePlayed}
          />
          <div className="mt-6 text-center">
             <p className="text-slate-400 text-sm">
               Press the corresponding keys on your keyboard or click them on screen.
             </p>
          </div>
        </section>

      </main>
    </div>
  );
};

export default App;