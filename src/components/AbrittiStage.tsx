import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import { ABRITTI_PIECES, AbrittiPiece } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import abrittiStageImg from '../assets/images/abritti_stage_1794301040649.jpg';

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function AbrittiStage() {
  const [selectedPiece, setSelectedPiece] = useState<AbrittiPiece>(ABRITTI_PIECES[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const oscRefs = useRef<OscillatorNode[]>([]);

  const stopAudio = () => {
    if (gainRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      gainRef.current.gain.setTargetAtTime(0.0001, now, 0.08);
    }
    setTimeout(() => {
      oscRefs.current.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Oscillator already stopped
        }
      });
      oscRefs.current = [];
    }, 150);
  };

  const startAudio = (baseFreq: number) => {
    stopAudio();
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContextClass();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.setTargetAtTime(0.055, ctx.currentTime, 0.25);
    masterGain.connect(ctx.destination);
    gainRef.current = masterGain;

    // Gentle tanpura-inspired fifth + octave harmonic drone
    const ratios = [1, 1.5, 2];
    const oscillators = ratios.map((ratio, idx) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(baseFreq * ratio, ctx.currentTime);
      oscGain.gain.setValueAtTime(idx === 0 ? 0.6 : 0.2, ctx.currentTime);
      osc.connect(oscGain);
      oscGain.connect(masterGain);
      osc.start();
      return osc;
    });
    oscRefs.current = oscillators;
  };

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= selectedPiece.durationSeconds) {
          setIsPlaying(false);
          stopAudio();
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isPlaying, selectedPiece.durationSeconds]);

  useEffect(() => {
    return () => {
      stopAudio();
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const handleSelectPiece = (piece: AbrittiPiece) => {
    setSelectedPiece(piece);
    setElapsed(0);
    if (isPlaying) {
      startAudio(piece.baseFrequency);
    }
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      stopAudio();
    } else {
      setIsPlaying(true);
      startAudio(selectedPiece.baseFrequency);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setElapsed(0);
    stopAudio();
  };

  const progressPercent = Math.min(
    100,
    (elapsed / selectedPiece.durationSeconds) * 100
  );
  const activeLineIndex = Math.min(
    selectedPiece.excerpt.length - 1,
    Math.floor(
      (elapsed / selectedPiece.durationSeconds) * selectedPiece.excerpt.length
    )
  );

  return (
    <section
      id="abritti"
      className="bg-[#111110] text-[#F4F3EF] py-20 md:py-28 border-t border-stone-800"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left column: Stage introduction & photo */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-wider uppercase text-stone-400">
                Abritti · Voice &amp; Recitation
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-white text-balance">
                Where rhythm, breath, and Bengali verse meet the stage.
              </h2>
              <p className="text-stone-300 text-base leading-relaxed tracking-[0.01em]">
                Beyond syntax and compilers, I practice <em className="font-serif italic text-white">abritti</em>—the art of Bengali poetry recitation. Teaching code and reciting poetry share the same core discipline: clarity of structure, deliberate pacing, and human resonance.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-stone-800 bg-stone-900">
              <ResilientImage
                src={abrittiStageImg}
                alt="Bonnhi performing Bengali poetry recitation on an intimate stage under warm spotlight"
                fallbackTitle="Abritti Stage Performance"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>

            <div className="flex items-center gap-3 text-xs text-stone-400 tracking-wide">
              <span>Acoustic Solo &amp; Ensemble</span>
              <span aria-hidden="true">·</span>
              <span>18 Stage Appearances</span>
              <span aria-hidden="true">·</span>
              <span>2019 — Present</span>
            </div>
          </div>

          {/* Right column: Interactive Recitation Repertoire & Player */}
          <div className="lg:col-span-7 space-y-8">
            {/* Repertoire selector */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-stone-400">
                Select a Recitation Piece
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ABRITTI_PIECES.map((piece) => {
                  const isActive = piece.id === selectedPiece.id;
                  return (
                    <button
                      key={piece.id}
                      type="button"
                      onClick={() => handleSelectPiece(piece)}
                      className={`text-left p-4 rounded-xl border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                        isActive
                          ? 'bg-stone-900 border-[#2563EB] text-white'
                          : 'bg-stone-950/60 border-stone-800 text-stone-300 hover:border-stone-700 hover:text-white'
                      }`}
                    >
                      <div className="font-serif text-base font-semibold truncate">
                        {piece.bengaliTitle}
                      </div>
                      <div className="text-xs text-stone-400 mt-1 truncate">
                        {piece.poet}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Piece Reader & Ambient Stage Player */}
            <div className="rounded-2xl border border-stone-800 bg-stone-950/80 p-6 md:p-8 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-stone-800 pb-5">
                <div>
                  <h4 className="font-serif text-2xl md:text-3xl font-semibold text-white">
                    {selectedPiece.bengaliTitle}
                  </h4>
                  <p className="text-sm text-stone-400 mt-1">
                    {selectedPiece.title} · {selectedPiece.poet}
                  </p>
                </div>
                <div className="text-xs text-stone-400 tabular-nums">
                  {selectedPiece.venue} · {selectedPiece.year}
                </div>
              </div>

              {/* Verse lines */}
              <blockquote className="space-y-3 py-2">
                {selectedPiece.excerpt.map((line, index) => {
                  const isHighlighted = isPlaying && index === activeLineIndex;
                  return (
                    <p
                      key={line}
                      className={`font-serif text-lg md:text-xl leading-relaxed transition-colors duration-300 ${
                        isHighlighted
                          ? 'text-white'
                          : isPlaying
                          ? 'text-stone-500'
                          : 'text-stone-200'
                      }`}
                    >
                      {line}
                    </p>
                  );
                })}
              </blockquote>

              <p className="text-sm text-stone-400 leading-relaxed">
                {selectedPiece.translationNote}
              </p>

              {/* Player Controls */}
              <div className="pt-4 border-t border-stone-800 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-4 h-4" />
                          <span>Pause Stage Drone</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          <span>Play Ambient Accompaniment</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      aria-label="Reset recitation timer"
                      className="p-2.5 rounded-lg border border-stone-800 text-stone-300 hover:text-white hover:border-stone-700 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-stone-400 font-mono tabular-nums">
                    <Volume2 className="w-4 h-4 text-stone-400" />
                    <span>{formatTime(elapsed)}</span>
                    <span aria-hidden="true">/</span>
                    <span>{selectedPiece.durationLabel}</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div
                  className="h-1.5 w-full bg-stone-800 rounded-full overflow-hidden"
                  role="progressbar"
                  aria-valuenow={Math.round(progressPercent)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full bg-[#2563EB] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
