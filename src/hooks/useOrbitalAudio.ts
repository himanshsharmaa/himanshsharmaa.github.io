import { useCallback, useEffect, useRef, useState } from 'react';

const BGM_SRC = '/assets/interstellar.mp3';
const TARGET_VOLUME = 0.35;
const FADE_DURATION_MS = 1100;

export interface OrbitalAudioState {
  isPlaying: boolean;
  isMuted: boolean;
  toggleAudio: () => void;
  unlockAudio: () => void;
}

/**
 * Manages the looping Interstellar background score (/assets/interstellar.mp3)
 * with smooth volume fading, autoplay attempt on load, automatic gesture unlock
 * when browser autoplay policy defers playback, and explicit user mute control.
 */
export function useOrbitalAudio(autoStartReady: boolean): OrbitalAudioState {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number>(0);
  const userMutedRef = useRef<boolean>(false);
  const startedRef = useRef<boolean>(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = 0;
    }
  }, []);

  const fadeVolume = useCallback(
    (audio: HTMLAudioElement, to: number, durationMs: number, onDone?: () => void) => {
      cancelFade();
      const from = audio.volume;
      const start = performance.now();

      const step = (now: number) => {
        const t = Math.min(1, (now - start) / Math.max(1, durationMs));
        const eased = 1 - Math.pow(1 - t, 3);
        audio.volume = Math.max(0, Math.min(1, from + (to - from) * eased));
        if (t < 1) {
          fadeRafRef.current = window.requestAnimationFrame(step);
        } else {
          fadeRafRef.current = 0;
          onDone?.();
        }
      };

      fadeRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const attemptPlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || userMutedRef.current) return;

    if (!audio.paused) {
      startedRef.current = true;
      setIsPlaying(true);
      return;
    }

    audio.volume = 0;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (userMutedRef.current) {
            audio.pause();
            return;
          }
          startedRef.current = true;
          setIsPlaying(true);
          fadeVolume(audio, TARGET_VOLUME, FADE_DURATION_MS);
        })
        .catch(() => {
          // Deferred until next user activation gesture (click, keydown, pointerdown)
        });
    }
  }, [fadeVolume]);

  useEffect(() => {
    const audio = new Audio(BGM_SRC);
    audio.loop = true;
    audio.volume = 0;
    audio.preload = 'auto';
    audioRef.current = audio;

    const handleEndedOrPause = () => {
      if (audio.paused) setIsPlaying(false);
    };
    const handlePlay = () => {
      setIsPlaying(true);
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handleEndedOrPause);

    const onGesture = () => {
      if (startedRef.current || userMutedRef.current) return;
      attemptPlayback();
    };

    window.addEventListener('pointerdown', onGesture, { passive: true });
    window.addEventListener('click', onGesture, { passive: true });
    window.addEventListener('keydown', onGesture, { passive: true });
    window.addEventListener('touchstart', onGesture, { passive: true });
    window.addEventListener('scroll', onGesture, { passive: true });

    // Try immediate playback at startup if browser permits autoplay
    attemptPlayback();

    return () => {
      cancelFade();
      window.removeEventListener('pointerdown', onGesture);
      window.removeEventListener('click', onGesture);
      window.removeEventListener('keydown', onGesture);
      window.removeEventListener('touchstart', onGesture);
      window.removeEventListener('scroll', onGesture);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handleEndedOrPause);
      audio.pause();
      audio.currentTime = 0;
      audio.src = '';
      audioRef.current = null;
    };
  }, [attemptPlayback, cancelFade]);

  useEffect(() => {
    if (autoStartReady && !userMutedRef.current && !startedRef.current) {
      attemptPlayback();
    }
  }, [autoStartReady, attemptPlayback]);

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused && !userMutedRef.current) {
      userMutedRef.current = true;
      setIsMuted(true);
      fadeVolume(audio, 0, 280, () => {
        audio.pause();
        setIsPlaying(false);
      });
    } else {
      userMutedRef.current = false;
      setIsMuted(false);
      attemptPlayback();
    }
  }, [attemptPlayback, fadeVolume]);

  return {
    isPlaying,
    isMuted,
    toggleAudio,
    unlockAudio: attemptPlayback,
  };
}
