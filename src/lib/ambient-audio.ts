export interface AmbientTrack {
  id: string;
  name: string;
  mood: string;
  url: string;
}

/**
 * 10 curated royalty-free upbeat, warm & luxury real-estate background tracks
 * hosted on Mixkit CDN (free for commercial use, no attribution required).
 */
export const AMBIENT_TRACKS: AmbientTrack[] = [
  {
    id: "happy-home",
    name: "Happy Home",
    mood: "Bright & welcoming",
    url: "https://assets.mixkit.co/music/801/801.mp3",
  },
  {
    id: "deep-urban",
    name: "Deep Urban",
    mood: "Modern luxury beat",
    url: "https://assets.mixkit.co/music/623/623.mp3",
  },
  {
    id: "serene-view",
    name: "Serene View",
    mood: "Sunny chillout lounge",
    url: "https://assets.mixkit.co/music/443/443.mp3",
  },
  {
    id: "driving-ambition",
    name: "Driving Ambition",
    mood: "Uplifting & energetic",
    url: "https://assets.mixkit.co/music/32/32.mp3",
  },
  {
    id: "cat-walk",
    name: "Cat Walk",
    mood: "Stylish upbeat groove",
    url: "https://assets.mixkit.co/music/371/371.mp3",
  },
  {
    id: "beautiful-dream",
    name: "Beautiful Dream",
    mood: "Warm acoustic guitar",
    url: "https://assets.mixkit.co/music/493/493.mp3",
  },
  {
    id: "sweet-september",
    name: "Sweet September",
    mood: "Relaxed sunny vibe",
    url: "https://assets.mixkit.co/music/282/282.mp3",
  },
  {
    id: "hazy-after-hours",
    name: "Hazy After Hours",
    mood: "Sleek evening lounge",
    url: "https://assets.mixkit.co/music/132/132.mp3",
  },
  {
    id: "see-line-funk",
    name: "See Line Funk",
    mood: "Smooth upscale groove",
    url: "https://assets.mixkit.co/music/105/105.mp3",
  },
  {
    id: "feeling-happy",
    name: "Feeling Happy",
    mood: "Cheerful & bright",
    url: "https://assets.mixkit.co/music/5/5.mp3",
  },
];

export function getAmbientTrackForIndex(index: number): AmbientTrack {
  return AMBIENT_TRACKS[
    ((index % AMBIENT_TRACKS.length) + AMBIENT_TRACKS.length) %
      AMBIENT_TRACKS.length
  ];
}

export class AmbientAudioPlayer {
  private audio: HTMLAudioElement | null = null;
  private fadeTimer: number | null = null;

  public start(track: AmbientTrack, targetVolume = 0.35) {
    this.stop();
    if (typeof window === "undefined") return;

    const audio = new Audio(track.url);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.02;
    this.audio = audio;

    audio
      .play()
      .then(() => {
        // Gentle fade-in over ~0.9s so it feels polished and welcoming
        const step = 0.03;
        this.fadeTimer = window.setInterval(() => {
          if (!this.audio) return;
          const next = Math.min(targetVolume, this.audio.volume + step);
          this.audio.volume = next;
          if (next >= targetVolume && this.fadeTimer !== null) {
            window.clearInterval(this.fadeTimer);
            this.fadeTimer = null;
          }
        }, 70);
      })
      .catch(() => {
        // Autoplay may require a click gesture on strict browsers.
      });
  }

  public stop() {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    if (this.audio) {
      try {
        this.audio.pause();
        this.audio.src = "";
      } catch {
        // ignore
      }
      this.audio = null;
    }
  }
}
