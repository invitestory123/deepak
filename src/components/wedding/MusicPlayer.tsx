import { motion } from "framer-motion";
import { Music, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { wedding } from "./data";

interface MusicPlayerProps {
  autoPlayTrigger?: boolean;
}

export function MusicPlayer({ autoPlayTrigger }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const audio = new Audio(wedding.song.src);
    audio.loop = true;
    audio.preload = "auto";
    audioRef.current = audio;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // When opener finishes and reveals page, trigger play
  useEffect(() => {
    if (autoPlayTrigger && audioRef.current && !hasInteracted) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        })
        .catch((err) => {
          console.warn("Autoplay blocked or waiting for user interaction:", err);
        });
    }
  }, [autoPlayTrigger, hasInteracted]);

  const togglePlay = () => {
    setHasInteracted(true);
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => {
        console.warn("Audio play error:", err);
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2"
    >
      <motion.button
        onClick={togglePlay}
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.06 }}
        aria-label={isPlaying ? "Pause wedding music" : "Play wedding music"}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-emerald-ink/90 text-gold shadow-gold backdrop-blur-md transition-all hover:border-gold hover:bg-emerald-deep"
      >
        {/* Animated aura ring when playing */}
        {isPlaying && (
          <motion.span
            className="absolute inset-0 rounded-full border border-gold/40"
            animate={{ scale: [1, 1.35, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeOut" }}
          />
        )}

        <div className="relative flex items-center justify-center">
          {isPlaying ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              className="flex items-center justify-center"
            >
              <Music className="h-5 w-5 text-gold" />
            </motion.div>
          ) : (
            <VolumeX className="h-5 w-5 text-gold/60" />
          )}
        </div>
      </motion.button>
    </motion.div>
  );
}
