import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, Music } from 'lucide-react';
import { playSound } from '../utils/sound';

export default function AudioPlayer({ config, isPlaying, setIsPlaying }) {
  const audioRef = useRef(null);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  // Load user preference
  useEffect(() => {
    const savedVol = localStorage.getItem('luxury_audio_vol');
    if (savedVol !== null) {
      setVolume(parseFloat(savedVol));
    }
  }, []);

  // Update volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
    localStorage.setItem('luxury_audio_vol', volume.toString());
  }, [volume, isMuted]);

  // Audio play/pause state
  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play().catch((err) => {
        console.log('Audio autoplay prevented:', err);
        setIsPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, setIsPlaying]);

  // Listen for auto-ducking events (when video plays in lightbox)
  useEffect(() => {
    const handleVideoPlay = () => {
      if (audioRef.current) {
        audioRef.current.volume = 0.1; // Duck audio
      }
    };

    const handleVideoPause = () => {
      if (audioRef.current) {
        audioRef.current.volume = isMuted ? 0 : volume; // Restore audio
      }
    };

    window.addEventListener('video-playing', handleVideoPlay);
    window.addEventListener('video-stopped', handleVideoPause);

    return () => {
      window.removeEventListener('video-playing', handleVideoPlay);
      window.removeEventListener('video-stopped', handleVideoPause);
    };
  }, [volume, isMuted]);

  const togglePlay = () => {
    playSound('click');
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    playSound('click');
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current && audioRef.current.duration) {
      setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
    }
  };

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    if (audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = pos * audioRef.current.duration;
      setProgress(pos * 100);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <audio
        ref={audioRef}
        src={config.audioTrack.url}
        onTimeUpdate={handleTimeUpdate}
        loop
      />

      <div className="glass-panel p-3 md:p-4 flex items-center gap-3 backdrop-blur-xl border border-[#D4AF37]/30 shadow-2xl rounded-2xl max-w-xs md:max-w-sm transition-all duration-300">
        {/* Track Cover Thumbnail with Equalizer */}
        <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-[#D4AF37]/40 shrink-0">
          <img
            src={config.audioTrack.cover}
            alt={config.audioTrack.title}
            className={`w-full h-full object-cover ${isPlaying ? 'scale-105' : ''}`}
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            {isPlaying ? (
              /* Animated Equalizer Waveform Bars */
              <div className="flex items-end gap-0.5 h-4">
                <div className="w-1 bg-[#F7E7CE] animate-pulse h-full" style={{ animationDuration: '0.6s' }} />
                <div className="w-1 bg-[#D4AF37] animate-pulse h-2/3" style={{ animationDuration: '0.4s' }} />
                <div className="w-1 bg-[#F7E7CE] animate-pulse h-full" style={{ animationDuration: '0.8s' }} />
                <div className="w-1 bg-[#D4AF37] animate-pulse h-1/2" style={{ animationDuration: '0.5s' }} />
              </div>
            ) : (
              <Music className="w-4 h-4 text-[#F7E7CE]" />
            )}
          </div>
        </div>

        {/* Info & Control */}
        <div className="flex-1 min-w-0 pr-1">
          <p className="font-serif text-sm font-semibold text-[#F7E7CE] truncate">
            {config.audioTrack.title}
          </p>
          <p className="font-sans text-[11px] text-[#CFCFCF]/70 truncate">
            {config.audioTrack.artist}
          </p>

          {/* Progress Bar */}
          <div
            onClick={handleSeek}
            className="w-full h-[3px] bg-white/10 rounded-full mt-2 cursor-pointer relative overflow-hidden"
          >
            <div
              className="h-full bg-gradient-to-r from-[#AA771C] via-[#D4AF37] to-[#F7E7CE]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={togglePlay}
            onMouseEnter={() => playSound('hover')}
            className="w-9 h-9 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center text-[#F7E7CE] hover:bg-[#D4AF37] hover:text-black transition-all shadow-md"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
          </button>

          <button
            onClick={toggleMute}
            onMouseEnter={() => playSound('hover')}
            className="p-1.5 text-[#CFCFCF] hover:text-[#D4AF37] transition-colors"
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4 text-red-400" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
