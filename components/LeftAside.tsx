import React, { useState, useRef, useEffect } from 'react';
import { generateLyrics } from '../services/geminiService';
import { LyricLine, Background } from '../types';
import { GRADIENTS } from '../constants';
import { UploadIcon, GenerateIcon, RecordIcon, StopIcon } from '../constants';

interface LeftAsideProps {
  setLyrics: React.Dispatch<React.SetStateAction<LyricLine[]>>;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  isLoading: boolean;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
  setBackground: React.Dispatch<React.SetStateAction<Background>>;
  setAudioSrc: React.Dispatch<React.SetStateAction<string | null>>;
}

const LeftAside: React.FC<LeftAsideProps> = ({ setLyrics, setIsLoading, isLoading, setError, setBackground, setAudioSrc }) => {
  const [theme, setTheme] = useState('');
  const [fileName, setFileName] = useState('');
  const [bgFileName, setBgFileName] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  const audioInputRef = useRef<HTMLInputElement>(null);
  const bgInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);
  
  const handleGenerateLyrics = async () => {
    if (!theme) {
      setError('Please provide a song title or theme.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setLyrics([]);
    try {
      const lyrics = await generateLyrics(theme);
      setLyrics(lyrics);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const setupSpeechRecognition = () => {
    // FIX: Cast window to `any` to support `SpeechRecognition` and vendor-prefixed `webkitSpeechRecognition`.
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError("Speech recognition is not supported in your browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onresult = (event: any) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        transcript += event.results[i][0].transcript;
      }
      const newLyrics = transcript.split('.').filter(line => line.trim() !== '').map(line => ({
          text: line.trim() + '.',
          duration: 3 + Math.random() * 2 // Assign a dynamic default duration
      }));
      setLyrics(prev => [...prev, ...newLyrics]);
    };

    recognition.onerror = (event: any) => {
      setError(`Speech recognition error: ${event.error}`);
      setIsRecording(false);
    };

    recognition.onend = () => {
      setIsRecording(false);
    };
    
    recognitionRef.current = recognition;
  };

  useEffect(() => {
    setupSpeechRecognition();
  }, []);

  const handleToggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      navigator.mediaDevices.getUserMedia({ audio: true }).then(() => {
        setLyrics([]);
        setError(null);
        recognitionRef.current?.start();
        setIsRecording(true);
      }).catch(err => {
        setError("Microphone access denied. Please allow microphone access in your browser settings.");
      });
    }
  };
  
  const handleAudioUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setAudioSrc(URL.createObjectURL(file));
      setFileName(file.name);
    }
  };

  const handleBackgroundUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const type = file.type.startsWith('image/') ? 'image' : 'video';
      setBackground({ type, value: URL.createObjectURL(file) });
      setBgFileName(file.name);
    }
  };

  const ControlButton: React.FC<{onClick: () => void, text: string, icon: React.ReactNode, disabled?: boolean, variant?: string}> = ({onClick, text, icon, disabled = false, variant = 'bg-cyan-600 hover:bg-cyan-700'}) => (
     <button
        onClick={onClick}
        disabled={disabled}
        className={`w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${disabled ? 'bg-gray-500 cursor-not-allowed' : `${variant} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 focus:ring-offset-gray-900`} transition-all duration-200`}
    >
        {icon}
        {text}
    </button>
  );

  return (
    <aside className="w-96 bg-gray-800/80 p-6 flex flex-col space-y-6 overflow-y-auto">
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-cyan-400 border-b border-gray-600 pb-2">1. Provide Content</h2>
        <div className="bg-gray-700/50 p-4 rounded-lg space-y-3">
            <p className="text-sm font-medium text-gray-300">Option A: Upload Audio & Generate AI Lyrics</p>
            <ControlButton onClick={() => audioInputRef.current?.click()} text={fileName || "Select Audio File"} icon={<UploadIcon className="w-5 h-5 mr-2" />} />
            <input type="file" accept="audio/*" ref={audioInputRef} onChange={handleAudioUpload} className="hidden" />
            <textarea
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                placeholder="Song Title or Theme (e.g., 'A sad song about a lost robot')"
                className="w-full h-20 p-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-cyan-500 focus:border-cyan-500 text-sm"
            />
            <ControlButton onClick={handleGenerateLyrics} text={isLoading ? "Generating..." : "Generate AI Lyrics"} icon={<GenerateIcon className="w-5 h-5 mr-2" />} disabled={!theme || isLoading} />
        </div>
        <div className="bg-gray-700/50 p-4 rounded-lg space-y-3">
            <p className="text-sm font-medium text-gray-300">Option B: Record & Transcribe Lyrics</p>
            <ControlButton 
              onClick={handleToggleRecording} 
              text={isRecording ? "Stop Recording" : "Record Lyrics"} 
              icon={isRecording ? <StopIcon className="w-5 h-5 mr-2" /> : <RecordIcon className="w-5 h-5 mr-2" />} 
              variant={isRecording ? 'bg-red-600 hover:bg-red-700' : 'bg-indigo-600 hover:bg-indigo-700'}
            />
             {isRecording && <p className="text-sm text-center text-yellow-400 animate-pulse">Listening...</p>}
        </div>
      </div>
      
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-cyan-400 border-b border-gray-600 pb-2">2. Set Background</h2>
         <div className="space-y-2">
            <ControlButton onClick={() => bgInputRef.current?.click()} text={bgFileName || "Upload Image / Video"} icon={<UploadIcon className="w-5 h-5 mr-2" />} />
            <input type="file" accept="image/*,video/*" ref={bgInputRef} onChange={handleBackgroundUpload} className="hidden" />
        </div>
        <div>
            <label className="text-sm font-medium text-gray-300">Or Select a Gradient</label>
            <div className="grid grid-cols-3 gap-2 mt-2">
                {GRADIENTS.map(g => (
                    <div key={g.name} className="relative group" onClick={() => setBackground({ type: 'gradient', value: g.class })}>
                        <div className={`w-full h-12 rounded-md cursor-pointer ${g.class} border-2 border-transparent group-hover:border-cyan-400 transition-all`}></div>
                        <span className="absolute bottom-1 right-1 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 px-1 rounded">{g.name}</span>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </aside>
  );
};

export default LeftAside;