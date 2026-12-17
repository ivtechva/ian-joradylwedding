export interface WeddingTrack {
  id: string;
  title: string;
  artist: string;
  src: string;
  type: 'preset' | 'custom';
}

export const PRIMARY_LOOP_TRACKS: WeddingTrack[] = [
  {
    id: "on-this-day",
    title: "On This Day",
    artist: "David Pomeranz",
    src: "/audio/on-this-day.mp3",
    type: "preset"
  },
  {
    id: "a-thousand-years",
    title: "A Thousand Years",
    artist: "Christina Perri",
    src: "/audio/a-thousand-years.mp3",
    type: "preset"
  }
];

export const CLASSICAL_TRACKS: WeddingTrack[] = [
  {
    id: "canon-in-d",
    title: "Canon in D Major",
    artist: "Johann Pachelbel (Instrumental Classic)",
    src: "/audio/canon-in-d.mp3",
    type: "preset"
  },
  {
    id: "clair-de-lune",
    title: "Clair de Lune",
    artist: "Claude Debussy (Romantic Piano)",
    src: "/audio/clair-de-lune.mp3",
    type: "preset"
  }
];

export interface AudioPlayerState {
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  currentTrack: WeddingTrack;
  currentTime: number;
  duration: number;
  playbackBlocked: boolean;
  hasInteracted: boolean;
  trackIndex: number;
  totalTracks: number;
}

class WeddingAudioManager {
  private players: Map<string, HTMLAudioElement> = new Map();
  private currentTrack: WeddingTrack = PRIMARY_LOOP_TRACKS[0];
  private isPlaying = false;
  private volume = 0.85;
  private isMuted = false;
  private currentTime = 0;
  private duration = 258;
  private listeners: Set<() => void> = new Set();
  private userInteracted = false;
  private playbackBlocked = false;
  private audioContext: AudioContext | null = null;

  constructor() {
    if (typeof window !== "undefined") {
      this.initPlayers();
      this.setupGlobalGestures();
    }
  }

  private initPlayers(): void {
    try {
      const saved = localStorage.getItem("wedding_music_track_v4");
      if (saved) {
        const parsed = JSON.parse(saved) as WeddingTrack;
        if (parsed && (parsed.id === "on-this-day" || parsed.id === "a-thousand-years")) {
          this.currentTrack = parsed;
        }
      }
    } catch {
      // ignore storage errors
    }

    PRIMARY_LOOP_TRACKS.forEach((track, idx) => {
      if (!this.players.has(track.id)) {
        const audio = new Audio();
        audio.src = track.src;
        audio.loop = false;
        audio.preload = "auto";
        audio.volume = this.isMuted ? 0 : this.volume;

        audio.addEventListener("play", () => {
          if (this.currentTrack.id === track.id) {
            this.isPlaying = true;
            this.playbackBlocked = false;
            this.notify();
          }
        });

        audio.addEventListener("pause", () => {
          if (this.currentTrack.id === track.id && !audio.ended) {
            this.isPlaying = false;
            this.notify();
          }
        });

        audio.addEventListener("timeupdate", () => {
          if (this.currentTrack.id === track.id) {
            this.currentTime = audio.currentTime;
            if (audio.duration && !isNaN(audio.duration) && audio.duration > 0) {
              this.duration = audio.duration;
            }
            this.notify();
          }
        });

        audio.addEventListener("ended", () => {
          const nextIdx = (idx + 1) % PRIMARY_LOOP_TRACKS.length;
          const nextTrack = PRIMARY_LOOP_TRACKS[nextIdx];
          this.playTrackById(nextTrack.id, true);
        });

        this.players.set(track.id, audio);
      }
    });

    CLASSICAL_TRACKS.forEach((track) => {
      if (!this.players.has(track.id)) {
        const audio = new Audio();
        audio.src = track.src;
        audio.loop = false;
        audio.preload = "none";
        audio.volume = this.isMuted ? 0 : this.volume;

        audio.addEventListener("play", () => {
          if (this.currentTrack.id === track.id) {
            this.isPlaying = true;
            this.playbackBlocked = false;
            this.notify();
          }
        });

        audio.addEventListener("pause", () => {
          if (this.currentTrack.id === track.id && !audio.ended) {
            this.isPlaying = false;
            this.notify();
          }
        });

        audio.addEventListener("timeupdate", () => {
          if (this.currentTrack.id === track.id) {
            this.currentTime = audio.currentTime;
            if (audio.duration && !isNaN(audio.duration) && audio.duration > 0) {
              this.duration = audio.duration;
            }
            this.notify();
          }
        });

        audio.addEventListener("ended", () => {
          this.playTrackById("on-this-day", true);
        });

        this.players.set(track.id, audio);
      }
    });
  }

  private setupGlobalGestures(): void {
    const unlock = () => {
      this.userInteracted = true;
      this.unlockWebAudio();
      this.primeAllPlayers();
    };
    window.addEventListener("click", unlock, { capture: true, passive: true, once: true });
    window.addEventListener("touchstart", unlock, { capture: true, passive: true, once: true });
  }

  private unlockWebAudio(): void {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx && !this.audioContext) {
        this.audioContext = new AudioCtx();
      }
      if (this.audioContext && this.audioContext.state === "suspended") {
        this.audioContext.resume();
      }
    } catch {
      // ignore
    }
  }

  private primeAllPlayers(): void {
    this.players.forEach((audio) => {
      try {
        if (audio.paused && audio.readyState === 0) {
          audio.load();
        }
      } catch {
        // ignore
      }
    });
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    this.listeners.forEach((cb) => cb());
  }

  private getActiveAudio(): HTMLAudioElement | null {
    return this.players.get(this.currentTrack.id) || null;
  }

  public forcePlay(): Promise<void> {
    this.userInteracted = true;
    this.initPlayers();
    this.unlockWebAudio();
    this.primeAllPlayers();

    const audio = this.getActiveAudio();
    if (!audio) return Promise.resolve();

    audio.volume = this.isMuted ? 0 : this.volume;
    return audio
      .play()
      .then(() => {
        this.isPlaying = true;
        this.playbackBlocked = false;
        this.notify();
      })
      .catch(() => {
        this.playbackBlocked = true;
        this.isPlaying = false;
        this.notify();
      });
  }

  public pause(): void {
    this.players.forEach((audio) => {
      try {
        audio.pause();
      } catch {
        // ignore
      }
    });
    this.isPlaying = false;
    this.notify();
  }

  public togglePlay(): void {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.forcePlay();
    }
  }

  public setVolume(val: number): void {
    this.volume = Math.max(0, Math.min(1, val));
    this.players.forEach((audio) => {
      audio.volume = this.isMuted ? 0 : this.volume;
    });
    this.notify();
  }

  public toggleMute(): void {
    this.isMuted = !this.isMuted;
    this.players.forEach((audio) => {
      audio.volume = this.isMuted ? 0 : this.volume;
    });
    this.notify();
  }

  public playTrackById(id: string, autoPlay = true): void {
    const allTracks = [...PRIMARY_LOOP_TRACKS, ...CLASSICAL_TRACKS];
    const target = allTracks.find((t) => t.id === id) || PRIMARY_LOOP_TRACKS[0];

    this.players.forEach((audio, key) => {
      if (key !== target.id) {
        try {
          audio.pause();
          audio.currentTime = 0;
        } catch {
          // ignore
        }
      }
    });

    this.currentTrack = target;
    try {
      localStorage.setItem("wedding_music_track_v4", JSON.stringify(target));
    } catch {
      // ignore
    }

    const active = this.players.get(target.id);
    if (active) {
      active.currentTime = 0;
      active.volume = this.isMuted ? 0 : this.volume;
      if (autoPlay || this.isPlaying || this.userInteracted) {
        active
          .play()
          .then(() => {
            this.isPlaying = true;
            this.playbackBlocked = false;
            this.notify();
          })
          .catch(() => {
            this.playbackBlocked = true;
            this.notify();
          });
      }
    }
    this.notify();
  }

  public setTrack(track: WeddingTrack, autoPlay = true): void {
    if (!this.players.has(track.id)) {
      const audio = new Audio();
      audio.src = track.src;
      audio.loop = false;
      audio.preload = "auto";
      audio.volume = this.isMuted ? 0 : this.volume;
      audio.addEventListener("timeupdate", () => {
        if (this.currentTrack.id === track.id) {
          this.currentTime = audio.currentTime;
          if (audio.duration && !isNaN(audio.duration) && audio.duration > 0) {
            this.duration = audio.duration;
          }
          this.notify();
        }
      });
      audio.addEventListener("ended", () => {
        this.playTrackById("on-this-day", true);
      });
      this.players.set(track.id, audio);
    }

    if (track.type === "custom") {
      this.players.forEach((audio, key) => {
        if (key !== track.id) {
          try {
            audio.pause();
            audio.currentTime = 0;
          } catch {
            // ignore
          }
        }
      });
      this.currentTrack = track;
      const active = this.players.get(track.id);
      if (active) {
        active.currentTime = 0;
        active.volume = this.isMuted ? 0 : this.volume;
        active
          .play()
          .then(() => {
            this.isPlaying = true;
            this.playbackBlocked = false;
            this.notify();
          })
          .catch(() => {
            this.playbackBlocked = true;
            this.notify();
          });
      }
      this.notify();
      return;
    }

    this.playTrackById(track.id, autoPlay);
  }

  public nextTrack(autoPlay = true): void {
    if (this.currentTrack.id === "on-this-day") {
      this.playTrackById("a-thousand-years", autoPlay);
    } else {
      this.playTrackById("on-this-day", autoPlay);
    }
  }

  public seek(seconds: number): void {
    const audio = this.getActiveAudio();
    if (audio) {
      audio.currentTime = Math.max(0, Math.min(seconds, this.duration));
      this.currentTime = audio.currentTime;
      this.notify();
    }
  }

  public jumpNearEnd(secondsLeft = 5): void {
    const audio = this.getActiveAudio();
    if (audio) {
      const total = audio.duration || this.duration || 258;
      const target = Math.max(0, total - secondsLeft);
      audio.currentTime = target;
      this.currentTime = target;
      if (!this.isPlaying) {
        this.forcePlay();
      }
      this.notify();
    }
  }

  public getState(): AudioPlayerState {
    const idx = PRIMARY_LOOP_TRACKS.findIndex((t) => t.id === this.currentTrack.id);
    return {
      isPlaying: this.isPlaying,
      volume: this.volume,
      isMuted: this.isMuted,
      currentTrack: this.currentTrack,
      currentTime: this.currentTime,
      duration: this.duration,
      playbackBlocked: this.playbackBlocked,
      hasInteracted: this.userInteracted,
      trackIndex: idx !== -1 ? idx + 1 : 1,
      totalTracks: PRIMARY_LOOP_TRACKS.length
    };
  }
}

export const weddingAudio = new WeddingAudioManager();
