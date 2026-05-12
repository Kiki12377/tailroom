import { useState, useRef, useEffect, useCallback } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Music, ChevronUp, ChevronDown, Leaf } from 'lucide-react';
import { Slider } from '@/components/ui/slider';

interface Track {
  id: number;
  title: string;
  artist: string;
  duration: string;
  emoji: string;
  url: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: '晨光疗愈曲',
    artist: '疗愈音场',
    duration: '∞',
    emoji: '🌿',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: 2,
    title: '溪流静心',
    artist: '疗愈音场',
    duration: '∞',
    emoji: '💧',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: 3,
    title: '自然冥想',
    artist: '疗愈音场',
    duration: '∞',
    emoji: '🐦',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
  {
    id: 4,
    title: '海浪呼吸',
    artist: '疗愈音场',
    duration: '∞',
    emoji: '🌊',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
  },
  {
    id: 5,
    title: '竹林风声',
    artist: '疗愈音场',
    duration: '∞',
    emoji: '🎋',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
  },
  {
    id: 6,
    title: '夜间星空',
    artist: '疗愈音场',
    duration: '∞',
    emoji: '🌙',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
  },
];

const MusicPlayer = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [volume, setVolume] = useState(70);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('0:00');
  const audioRef = useRef<HTMLAudioElement>(null);
  const progressInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentTrack = TRACKS[currentIndex];

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const startProgressTracking = useCallback(() => {
    if (progressInterval.current) clearInterval(progressInterval.current);
    progressInterval.current = setInterval(() => {
      const audio = audioRef.current;
      if (audio && audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
        setCurrentTime(formatTime(audio.currentTime));
      }
    }, 500);
  }, []);

  const stopProgressTracking = useCallback(() => {
    if (progressInterval.current) clearInterval(progressInterval.current);
  }, []);

  useEffect(() => {
    return () => stopProgressTracking();
  }, [stopProgressTracking]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume / 100;
  }, [volume, isMuted]);

  const playTrack = useCallback(async (index?: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const trackIndex = index !== undefined ? index : currentIndex;
    const track = TRACKS[trackIndex];
    try {
      if (audio.src !== track.url) {
        audio.src = track.url;
        audio.load();
      }
      await audio.play();
      setIsPlaying(true);
      startProgressTracking();
    } catch (err) {
      console.warn('Audio play error:', err);
      setIsPlaying(false);
    }
  }, [currentIndex, startProgressTracking]);

  const pauseTrack = useCallback(() => {
    const audio = audioRef.current;
    if (audio) audio.pause();
    setIsPlaying(false);
    stopProgressTracking();
  }, [stopProgressTracking]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pauseTrack();
    } else {
      playTrack();
    }
  }, [isPlaying, pauseTrack, playTrack]);

  const prev = useCallback(() => {
    const newIndex = (currentIndex - 1 + TRACKS.length) % TRACKS.length;
    setCurrentIndex(newIndex);
    setProgress(0);
    setCurrentTime('0:00');
    if (isPlaying) {
      setTimeout(() => playTrack(newIndex), 50);
    }
  }, [currentIndex, isPlaying, playTrack]);

  const next = useCallback(() => {
    const newIndex = (currentIndex + 1) % TRACKS.length;
    setCurrentIndex(newIndex);
    setProgress(0);
    setCurrentTime('0:00');
    if (isPlaying) {
      setTimeout(() => playTrack(newIndex), 50);
    }
  }, [currentIndex, isPlaying, playTrack]);

  const handleEnded = useCallback(() => {
    const newIndex = (currentIndex + 1) % TRACKS.length;
    setCurrentIndex(newIndex);
    setProgress(0);
    setCurrentTime('0:00');
    setTimeout(() => playTrack(newIndex), 50);
  }, [currentIndex, playTrack]);

  const selectTrack = (index: number) => {
    setCurrentIndex(index);
    setProgress(0);
    setCurrentTime('0:00');
    pauseTrack();
  };

  const handleProgressClick = (val: number[]) => {
    const audio = audioRef.current;
    if (audio && audio.duration) {
      audio.currentTime = (val[0] / 100) * audio.duration;
      setProgress(val[0]);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none">
      <div className="max-w-2xl mx-auto px-4 pb-4 pointer-events-auto">
        <div className="bg-card/95 backdrop-blur-xl border border-border/30 rounded-[2rem] shadow-2xl shadow-primary/10 overflow-hidden">
          {/* Expanded playlist */}
          {isExpanded && (
            <div className="px-5 pt-5 pb-3 border-b border-border/20 space-y-1 max-h-52 overflow-y-auto">
              <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-3 flex items-center gap-1.5">
                <Music className="h-3 w-3" /> 疗愈曲目
              </p>
              {TRACKS.map((track, index) => (
                <button
                  key={track.id}
                  onClick={() => selectTrack(index)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-all text-left group ${
                    index === currentIndex
                      ? 'bg-primary/10 text-primary'
                      : 'hover:bg-accent/30 text-foreground/60 hover:text-foreground'
                  }`}
                >
                  <span className="text-base shrink-0">{track.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate">{track.title}</p>
                    <p className="text-[10px] opacity-50 truncate">{track.artist}</p>
                  </div>
                  <span className="text-[10px] opacity-40 shrink-0">{track.duration}</span>
                  {index === currentIndex && isPlaying && (
                    <div className="flex gap-0.5 items-end shrink-0">
                      {[1,2,3].map(i => (
                        <div key={i} className="w-0.5 bg-primary rounded-full animate-bounce" style={{ height: `${8 + i * 4}px`, animationDelay: `${i * 0.1}s` }} />
                      ))}
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}

          {/* Progress bar */}
          <div className="px-5 pt-4 pb-0">
            <Slider
              value={[progress]}
              min={0}
              max={100}
              step={0.1}
              onValueChange={handleProgressClick}
              className="h-1 [&>span:first-child]:h-1 [&>span:first-child]:bg-primary/20 [&_[role=slider]]:h-3 [&_[role=slider]]:w-3 [&_[role=slider]]:border-0 [&_[role=slider]]:bg-primary [&_[data-disabled]]:opacity-50"
            />
          </div>

          {/* Main controls */}
          <div className="px-5 py-3 flex items-center gap-4">
            {/* Track info */}
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className={`w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-lg shrink-0 ${isPlaying ? 'animate-[spin_8s_linear_infinite]' : ''}`}
                style={isPlaying ? { animationPlayState: 'running' } : { animationPlayState: 'paused' }}>
                {currentTrack.emoji}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-foreground truncate">{currentTrack.title}</p>
                <p className="text-[10px] text-foreground/40 truncate">{currentTime} · {currentTrack.duration}</p>
              </div>
            </div>

            {/* Playback controls */}
            <div className="flex items-center gap-1 shrink-0">
              <button onClick={prev} className="p-2 rounded-xl hover:bg-primary/10 text-foreground/50 hover:text-primary transition-colors">
                <SkipBack className="h-4 w-4" />
              </button>
              <button
                onClick={togglePlay}
                className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all active:scale-95"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
              </button>
              <button onClick={next} className="p-2 rounded-xl hover:bg-primary/10 text-foreground/50 hover:text-primary transition-colors">
                <SkipForward className="h-4 w-4" />
              </button>
            </div>

            {/* Volume + expand */}
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={() => setIsMuted(v => !v)} className="p-1.5 rounded-xl hover:bg-primary/10 text-foreground/40 hover:text-primary transition-colors">
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
              <div className="w-16 hidden sm:block">
                <Slider
                  value={[isMuted ? 0 : volume]}
                  min={0}
                  max={100}
                  step={1}
                  onValueChange={v => { setVolume(v[0]); setIsMuted(false); }}
                  className="h-1 [&>span:first-child]:h-1 [&>span:first-child]:bg-primary/20 [&_[role=slider]]:h-3 [&_[role=slider]]:w-3 [&_[role=slider]]:border-0 [&_[role=slider]]:bg-primary"
                />
              </div>
              <button onClick={() => setIsExpanded(v => !v)} className="p-1.5 rounded-xl hover:bg-primary/10 text-foreground/40 hover:text-primary transition-colors">
                {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* TailRoom label */}
          <div className="flex items-center justify-center gap-1 pb-2.5 opacity-30">
            <Leaf className="h-2.5 w-2.5 text-primary" />
            <span className="text-[9px] brand-font text-primary tracking-widest">TailRoom 疗愈音场</span>
          </div>
        </div>
      </div>
      <audio ref={audioRef} onEnded={handleEnded} />
    </div>
  );
};

export default MusicPlayer;
