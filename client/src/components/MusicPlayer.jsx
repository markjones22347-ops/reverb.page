import { useState, useRef } from 'react';

function MusicPlayer({ musicUrl }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="mt-8">
      <audio
        ref={audioRef}
        src={musicUrl}
        onEnded={() => setIsPlaying(false)}
      />
      <button
        onClick={togglePlay}
        className="px-4 py-2 rounded-full border-2 hover:opacity-80 transition-opacity"
        style={{
          borderColor: 'currentColor'
        }}
      >
        {isPlaying ? '⏸ Pause' : '▶ Play Music'}
      </button>
    </div>
  );
}

export default MusicPlayer;
