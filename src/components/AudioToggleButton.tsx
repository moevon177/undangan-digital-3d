import React from 'react';
import { Disc3, Volume2, VolumeX } from 'lucide-react';

interface AudioToggleButtonProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export const AudioToggleButton: React.FC<AudioToggleButtonProps> = ({ isPlaying, onToggle }) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Matikan musik latar' : 'Putar musik latar'}
      title={isPlaying ? 'Musik Aktif (Klik untuk jeda)' : 'Musik Dijeda (Klik untuk putar)'}
      className="fixed bottom-6 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#D7BB83]/80 bg-[#131313]/85 text-[#FFF2D8] shadow-[0_6px_20px_rgba(0,0,0,0.45)] backdrop-blur-md transition hover:scale-105 cursor-pointer"
    >
      {isPlaying ? (
        <div className="relative flex items-center justify-center">
          <Disc3 className="w-6 h-6 text-[#E0C387] animate-spin-slow" />
          <Volume2 className="w-2.5 h-2.5 absolute text-white" />
        </div>
      ) : (
        <VolumeX className="w-5 h-5 text-[#F4D8AA]" />
      )}
    </button>
  );
};
