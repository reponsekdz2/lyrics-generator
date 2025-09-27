
import React, { useState } from 'react';
import LeftAside from './components/LeftAside';
import RightAside from './components/RightAside';
import MainCanvas from './components/MainCanvas';
import { LyricLine, StyleOptions, Background } from './types';
import { INITIAL_STYLE_OPTIONS } from './constants';
import { LogoIcon } from './constants';

const App: React.FC = () => {
  const [lyrics, setLyrics] = useState<LyricLine[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [styleOptions, setStyleOptions] = useState<StyleOptions>(INITIAL_STYLE_OPTIONS);
  const [background, setBackground] = useState<Background>({ type: 'gradient', value: 'bg-gradient-to-br from-gray-900 to-slate-800' });
  const [audioSrc, setAudioSrc] = useState<string | null>(null);

  const Header: React.FC = () => (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 p-4 fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto flex items-center justify-center">
        <LogoIcon className="w-8 h-8 mr-3 text-cyan-400" />
        <h1 className="text-2xl font-bold text-white tracking-wider font-orbitron">Lyric Vision AI</h1>
      </div>
    </header>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="flex h-screen pt-16">
        <LeftAside 
          setLyrics={setLyrics} 
          setIsLoading={setIsLoading}
          isLoading={isLoading}
          setError={setError}
          setBackground={setBackground}
          setAudioSrc={setAudioSrc}
        />
        <MainCanvas 
          lyrics={lyrics} 
          styleOptions={styleOptions} 
          background={background}
          audioSrc={audioSrc}
          isLoading={isLoading}
          error={error}
        />
        <RightAside 
          styleOptions={styleOptions} 
          setStyleOptions={setStyleOptions}
        />
      </main>
    </div>
  );
};

export default App;
