
import React, { useState, useEffect, useRef } from 'react';
import { LyricLine, StyleOptions, Background } from '../types';
import { GenerateIcon } from '../constants';

interface MainCanvasProps {
  lyrics: LyricLine[];
  styleOptions: StyleOptions;
  background: Background;
  audioSrc: string | null;
  isLoading: boolean;
  error: string | null;
}

const MainCanvas: React.FC<MainCanvasProps> = ({ lyrics, styleOptions, background, audioSrc, isLoading, error }) => {
  const [activeLineIndex, setActiveLineIndex] = useState(-1);
  const audioRef = useRef<HTMLAudioElement>(null);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    setActiveLineIndex(-1);

    if (lyrics.length > 0) {
      let cumulativeTime = 0;
      lyrics.forEach((line, index) => {
        const timeout = setTimeout(() => {
          setActiveLineIndex(index);
        }, cumulativeTime * 1000);
        timeoutsRef.current.push(timeout);
        cumulativeTime += line.duration;
      });
    }

    return () => {
      timeoutsRef.current.forEach(clearTimeout);
    };
  }, [lyrics]);

  const handleAudioPlay = () => {
    setActiveLineIndex(-1);
    let cumulativeTime = 0;
    lyrics.forEach((line, index) => {
      const timeout = setTimeout(() => {
        setActiveLineIndex(index);
      }, cumulativeTime * 1000);
      timeoutsRef.current.push(timeout);
      cumulativeTime += line.duration;
    });
  };

  const handleAudioEnded = () => {
    setActiveLineIndex(-1);
  };

  const textStyle: React.CSSProperties = {
    fontFamily: styleOptions.fontFamily,
    fontSize: `${styleOptions.fontSize}px`,
    fontWeight: styleOptions.fontWeight,
    textAlign: styleOptions.textAlign,
    textShadow: styleOptions.textShadow,
    letterSpacing: `${styleOptions.letterSpacing}px`,
    color: styleOptions.colorType === 'solid' ? styleOptions.color : undefined,
  };

  const renderBackground = () => {
    if (background.type === 'image') {
      return <img src={background.value} alt="background" className="absolute inset-0 w-full h-full object-cover" />;
    }
    if (background.type === 'video') {
      return <video src={background.value} autoPlay loop muted className="absolute inset-0 w-full h-full object-cover" />;
    }
    return <div className={`absolute inset-0 w-full h-full ${background.value}`} />;
  };

  const currentLyric = activeLineIndex !== -1 ? lyrics[activeLineIndex] : null;

  return (
    <section className="flex-1 flex flex-col bg-black relative overflow-hidden">
      <div className="flex-1 relative flex items-center justify-center">
        {renderBackground()}
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative p-8 w-full h-full flex items-center justify-center">
          {isLoading && <div className="text-center text-xl text-gray-300"><GenerateIcon className="w-12 h-12 mx-auto animate-spin text-cyan-400 mb-4" /><p>Generating AI lyrics...</p></div>}
          {error && <div className="text-xl text-red-400 max-w-md text-center">{error}</div>}
          {!isLoading && !error && lyrics.length === 0 && (
             <div className="text-center text-gray-400 max-w-lg">
                <h2 className="text-3xl font-bold mb-4 text-white">Welcome to Lyric Vision AI</h2>
                <p className="text-lg">Bring your music to life. Use the panel on the left to:</p>
                <ul className="mt-4 space-y-2 text-left inline-block">
                    <li className="flex items-center"><span className="text-cyan-400 mr-2">→</span> Generate lyrics with AI from a theme.</li>
                    <li className="flex items-center"><span className="text-cyan-400 mr-2">→</span> Record your voice and get instant transcriptions.</li>
                    <li className="flex items-center"><span className="text-cyan-400 mr-2">→</span> Upload a background image or video.</li>
                </ul>
            </div>
          )}
          {currentLyric && (
            <div
              key={activeLineIndex}
              style={textStyle}
              className={`${styleOptions.colorType === 'gradient' ? `${styleOptions.gradient} bg-clip-text text-transparent` : ''} ${styleOptions.animation}`}
            >
              {currentLyric.text}
            </div>
          )}
        </div>
      </div>
      {audioSrc && (
        <div className="bg-gray-800/70 backdrop-blur-sm p-4">
          <audio 
            ref={audioRef} 
            src={audioSrc} 
            controls 
            className="w-full"
            onPlay={handleAudioPlay}
            onEnded={handleAudioEnded}
            onPause={() => timeoutsRef.current.forEach(clearTimeout)}
          />
        </div>
      )}
    </section>
  );
};

export default MainCanvas;
