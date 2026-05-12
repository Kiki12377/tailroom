import { useState, useRef, useEffect, useCallback } from 'react';
import {
  Play, Pause, SkipBack, SkipForward,
  Volume2, VolumeX, ChevronUp, ChevronDown, Leaf, Music2
} from 'lucide-react';
import { Slider } from '@/components/ui/slider';

interface Track {
  id: number;
  title: string;
  artist: string;
  emoji: string;
  url: string;
}

const TRACKS: Track[] = [
  { id: 1, title: '晨光疗愈曲', artist: '疗愈音场', emoji: '🌿', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: '溪流静心', artist: '疗愈音场', emoji: '💧', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: '自然冥想', artist: '疗愈音场', emoji: '🐦', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: 4, title: '海浪呼吸', artist: '疗愈音场', emoji: '🌊', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
  { id: 5, title: '竹林风声', artist: '疗愈音场', emoji: '🎋', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
  { id: 6, title: '夜间星空', artist: '疗愈音场', emoji: '🌙', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3' },
];

export default function MusicPlayer() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [volume, setVolume] = useState(70);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('0:00');
  const [duration, setDuration] = useState('0:00');

  const audioRef = useRef<HTMLAudioElement>(null);
  const rafRef = useRef<number | null>(null);

  const currentTrack = TRACKS[currentIndex];

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  // Sync volume/mute to audio element
  useEffect(() => {
    const a = audioRef.current;
    if (a) a.volume = isMuted ? 0 : volume / 100;
  }, [volume, isMuted]);

  // RAF-based progress tracker
  const tick = useCallback(() => {
    const a = audioRef.current;
    if (a && a.duration) {
      setProgress((a.currentTime / a.duration) * 100);
      setCurrentTime(fmt(a.currentTime));
    }
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const startTick = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  }, [tick]);

  const stopTick = useCallback(() => {
    if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
  }, []);

  useEffect(() => () => stopTick(), [stopTick]);

  // Load + play a specific track index
  const loadAndPlay = useCallback(async (idx: number) => {
    const a = audioRef.current;
    if (!a) return;
    a.src = TRACKS[idx].url;
    a.load();
    try {
      await a.play();
      setIsPlaying(true);
      startTick();
    } catch (err) {
      console.warn('Playback error:', err);
      setIsPlaying(false);
    }
  }, [startTick]);

  const togglePlay = useCallback(async () => {
    const a = audioRef.current;
    if (!a) return;
    if (isPlaying) {
      a.pause();
      setIsPlaying(false);
      stopTick();
    } else {
      if (!a.src || a.src === window.location.href) {
        await loadAndPlay(currentIndex);
      } else {
        try {
          await a.play();
          setIsPlaying(true);
          startTick();
        } catch (err) {
          console.warn('Playback error:', err);
        }
      }
    }
  }, [isPlaying, currentIndex, loadAndPlay, startTick, stopTick]);

  const goTo = useCallback((idx: number) => {
    const next = (idx + TRACKS.length) % TRACKS.length;
    setCurrentIndex(next);
    setProgress(0);
    setCurrentTime('0:00');
    setDuration('0:00');
    if (isPlaying) loadAndPlay(next);
    else {
      const a = audioRef.current;
      if (a) { a.src = TRACKS[next].url; a.load(); }
    }
  }, [isPlaying, loadAndPlay]);

  const selectTrack = useCallback((idx: number) => {
    setIsExpanded(false);
    goTo(idx);
  }, [goTo]);

  const handleProgressChange = (val: number[]) => {
    const a = audioRef.current;
    if (a && a.duration) {
      a.currentTime = (val[0] / 100) * a.duration;
      setProgress(val[0]);
    }
  };

  const handleEnded = useCallback(() => {
    const next = (currentIndex + 1) % TRACKS.length;
    setCurrentIndex(next);
    setProgress(0);
    setCurrentTime('0:00');
    loadAndPlay(next);
  }, [currentIndex, loadAndPlay]);

  const handleLoadedMetadata = () => {
    const a = audioRef.current;
    if (a) setDuration(fmt(a.duration));
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none">
      <div className="max-w-2xl mx-auto px-3 pb-3 pointer-events-auto">
        <div className="bg-card/96 backdrop-blur-2xl border border-border/40 rounded-[2rem] shadow-2xl shadow-primary/10 overflow-hidden">

          {/* Playlist panel */}
          {isExpanded && (
            <div className="px-4 pt-4 pb-2 border-b border-border/20 max-h-56 overflow-y-auto space-y-0.5">
              <p className="text-[10px] font-bold text-primary/60 uppercase tracking-widest mb-3 flex items-center gap-1.5 px-1">
                <Music2 className="h-3 w-3" /> 疗愈曲目
              </p>
              {TRACKS.map((track, idx) => {
                const active = idx === currentIndex;
                return (
                  <button
                    key={track.id}
                    onClick={() => selectTrack(idx)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-all text-left ${
                      active ? 'bg-primary/12 text-primary' : 'hover:bg-accent/30 text-foreground/60 hover:text-foreground'
                    }`}
                  >
                    <span className="text-base shrink-0">{track.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium truncate">{track.title}</p>
                      <p className="text-[10px] opacity-50">{track.artist}</p>
                    </div>
                    {active && isPlaying && (
                      <span className="flex gap-[2px] items-end shrink-0">
                        {[10, 14, 9].map((h, i) => (
                          <span
                            key={i}
                            className="w-[3px] bg-primary rounded-full"
                            style={{ height: h, animation: `bounce 0.6s ease-in-out ${i * 0.15}s infinite alternate` }}
                          />
                        ))}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Progress bar */}
          <div className="px-5 pt-3 pb-0">
            <Slider
              value={[progress]}
              min={0} max={100} step={0.1}
              onValueChange={handleProgressChange}
              className="h-1 [&>span:first-child]:h-1 [&>span:first-child]:bg-primary/15 [&_[role=slider]]:h-3 [&_[role=slider]]:w-3 [&_[role=slider]]:border-0 [&_[role=slider]]:bg-primary [&_[role=slider]]:shadow-sm"
            />
            <div className="flex justify-between mt-0.5 px-0.5">
              <span className="text-[9px] text-foreground/30">{currentTime}</span>
              <span className="text-[9px] text-foreground/30">{duration}</span>
            </div>
          </div>

          {/* Controls row */}
          <div className="px-4 pb-3 pt-1 flex items-center gap-3">
            {/* Track info */}
            <div className="flex items-center gap-2.5 flex-1 min-w-0">
              <div
                className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-base shrink-0 transition-transform"
                style={{ animation: isPlaying ? 'spin 10s linear infinite' : 'none' }}
              >
                {currentTrack.emoji}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-foreground truncate leading-tight">{currentTrack.title}</p>
                <p className="text-[10px] text-foreground/40 truncate">{currentTrack.artist}</p>
              </div>
            </div>

            {/* Playback controls */}
            <div className="flex items-center gap-0.5 shrink-0">
              <button
                onClick={() => goTo(currentIndex - 1)}
                className="p-2 rounded-xl hover:bg-primary/10 text-foreground/40 hover:text-primary transition-colors"
                aria-label="上一曲"
              >
                <SkipBack className="h-4 w-4" />
              </button>

              <button
                onClick={togglePlay}
                className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/25 hover:bg-primary/90 active:scale-95 transition-all mx-1"
                aria-label={isPlaying ? '暂停' : '播放'}
              >
                {isPlaying
                  ? <Pause className="h-4 w-4" />
                  : <Play className="h-4 w-4 ml-0.5" />}
              </button>

              <button
                onClick={() => goTo(currentIndex + 1)}
                className="p-2 rounded-xl hover:bg-primary/10 text-foreground/40 hover:text-primary transition-colors"
                aria-label="下一曲"
              >
                <SkipForward className="h-4 w-4" />
              </button>
            </div>

            {/* Volume + expand */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => setIsMuted(v => !v)}
                className="p-1.5 rounded-xl hover:bg-primary/10 text-foreground/40 hover:text-primary transition-colors"
                aria-label={isMuted ? '取消静音' : '静音'}
              >
                {isMuted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
              <div className="w-16 hidden sm:block">
                <Slider
                  value={[isMuted ? 0 : volume]}
                  min={0} max={100} step={1}
                  onValueChange={v => { setVolume(v[0]); setIsMuted(false); }}
                  className="h-1 [&>span:first-child]:h-1 [&>span:first-child]:bg-primary/15 [&_[role=slider]]:h-3 [&_[role=slider]]:w-3 [&_[role=slider]]:border-0 [&_[role=slider]]:bg-primary"
                />
              </div>
              <button
                onClick={() => setIsExpanded(v => !v)}
                className="p-1.5 rounded-xl hover:bg-primary/10 text-foreground/40 hover:text-primary transition-colors"
                aria-label={isExpanded ? '收起曲目' : '展开曲目'}
              >
                {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Branding */}
          <div className="flex items-center justify-center gap-1 pb-2 opacity-25">
            <Leaf className="h-2.5 w-2.5 text-primary" />
            <span className="text-[9px] brand-font text-primary tracking-widest">TailRoom 疗愈音场</span>
          </div>
        </div>
      </div>

      <audio
        ref={audioRef}
        onEnded={handleEnded}
        onLoadedMetadata={handleLoadedMetadata}
      />
    </div>
  );
}
