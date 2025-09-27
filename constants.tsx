
import { StyleOptions } from './types';
import React from 'react';

export const FONTS = [
  // Sans-serif
  'Roboto', 'Montserrat', 'Lato', 'Oswald', 'Raleway', 'Poppins', 'Nunito', 'Barlow', 'Exo 2', 'Fira Sans', 'Ubuntu', 'PT Sans', 'Cabin', 'Dosis', 'Hind', 'Quicksand', 'Comfortaa',
  // Serif
  'Merriweather', 'Playfair Display', 'Cormorant Garamond', 'Bitter', 'Crimson Text', 'Arvo', 'Vollkorn', 'Rokkitt', 'Zilla Slab', 'Cardo', 'Old Standard TT', 'Crete Round', 'Patua One', 'Cinzel',
  // Display
  'Bebas Neue', 'Anton', 'Abril Fatface', 'Fjalla One', 'Teko', 'Orbitron', 'Righteous', 'Alfa Slab One', 'Bangers', 'Luckiest Guy', 'Fredoka One', 'Chewy', 'Audiowide', 'Bungee', 'Monoton', 'Unica One', 'Syncopate', 'Black Ops One', 'Eater', 'Nosifier', 'Metal Mania', 'Faster One', 'Rye', 'Graduate', 'Limelight',
  // Handwriting / Script
  'Lobster', 'Pacifico', 'Caveat', 'Dancing Script', 'Indie Flower', 'Shadows Into Light', 'Amatic SC', 'Josefin Sans', 'Sacramento', 'Kaushan Script', 'Great Vibes', 'Rock Salt', 'Homemade Apple', 'Permanent Marker', 'Courgette', 'Satisfy', 'Handlee', 'Architects Daughter', 'Patrick Hand', 'Coming Soon', 'Gloria Hallelujah', 'Covered By Your Grace', 'Kalam', 'Stalemate', 'Tangerine', 'Italianno', 'Allura', 'Alex Brush', 'Parisienne', 'Marck Script', 'Calligraffitti', 'Nothing You Could Do', 'Reenie Beanie', 'Over the Rainbow', 'Gochi Hand', 'Schoolbell',
  // Monospace
  'Press Start 2P', 'Special Elite', 'Source Code Pro', 'Inconsolata', 'Anonymous Pro', 'Cutive Mono', 'Share Tech Mono', 'VT323'
];

export const GRADIENTS = [
  { name: 'Twilight', class: 'bg-gradient-to-r from-blue-700 via-blue-800 to-gray-900' },
  { name: 'Sunrise', class: 'bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500' },
  { name: 'Ocean', class: 'bg-gradient-to-r from-green-300 via-blue-500 to-purple-600' },
  { name: 'Fire', class: 'bg-gradient-to-r from-yellow-500 via-orange-600 to-red-700' },
  { name: 'Galaxy', class: 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500' },
  { name: 'Forest', class: 'bg-gradient-to-r from-green-500 to-green-700' },
  { name: 'Royal', class: 'bg-gradient-to-r from-blue-500 to-indigo-600' },
  { name: 'Sunset', class: 'bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500' },
  { name: 'Mojave', class: 'bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-700' },
  { name: 'Peachy', class: 'bg-gradient-to-r from-red-200 via-red-300 to-yellow-200' },
  { name: 'Cyberspace', class: 'bg-gradient-to-r from-gray-700 via-gray-900 to-black' },
  { name: 'Passion', class: 'bg-gradient-to-r from-rose-500 via-red-400 to-red-500' },
  { name: 'Crystal', class: 'bg-gradient-to-r from-cyan-200 to-cyan-400' },
  { name: 'Mermaid', class: 'bg-gradient-to-r from-teal-300 to-blue-500' },
  { name: 'Velvet', class: 'bg-gradient-to-r from-purple-800 to-pink-900' },
  { name: 'Mango', class: 'bg-gradient-to-r from-yellow-500 to-orange-500' },
  { name: 'Emerald', class: 'bg-gradient-to-r from-emerald-500 to-lime-600' },
  { name: 'Cosmic', class: 'bg-gradient-to-r from-purple-900 to-indigo-500' }
];

export const ANIMATIONS = [
  { name: 'None', class: '' },
  { name: 'Fade In', class: 'animate-fade-in' },
  { name: 'Slide Up', class: 'animate-slide-up' },
  { name: 'Slide In Top', class: 'animate-slide-in-top' },
  { name: 'Slide In Right', class: 'animate-slide-in-right' },
  { name: 'Slide In Left', class: 'animate-slide-in-left' },
  { name: 'Zoom In', class: 'animate-zoom-in' },
  { name: 'Focus In', class: 'animate-text-focus-in' },
  { name: 'Pop Up', class: 'animate-text-pop-up-top' },
  { name: 'Expand Tracking', class: 'animate-tracking-in-expand' },
  { name: 'Bounce In', class: 'animate-bounce-in-top' },
  { name: 'Flip In', class: 'animate-flip-in-hor-bottom' },
  { name: 'Slit In', class: 'animate-slit-in-vertical' },
  { name: 'Shadow Drop', class: 'animate-text-shadow-drop-center' },
  { name: 'Ken Burns', class: 'animate-ken-burns-top' },
  { name: 'Flicker', class: 'animate-flicker-in-1' },
  { name: 'Typing', class: 'animate-typing' },
  { name: 'Glitch', class: 'animate-glitch' },
  { name: 'Heart Beat', class: 'animate-heart-beat' },
  { name: 'Rotate In', class: 'animate-rotate-in-center' },
  { name: 'Text Reveal', class: 'animate-reveal-text' },
  { name: 'Karaoke', class: 'karaoke-style' },
];

export const INITIAL_STYLE_OPTIONS: StyleOptions = {
  fontFamily: 'Roboto',
  fontSize: 48,
  fontWeight: 700,
  color: '#FFFFFF',
  gradient: 'bg-gradient-to-r from-cyan-400 to-blue-500',
  colorType: 'solid',
  textAlign: 'center',
  animation: 'animate-fade-in',
  textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
  letterSpacing: 0,
};

// SVG Icons
export const LogoIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 2.016c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12.016 6.477 2.016 12 2.016zm0 18c4.411 0 8-3.589 8-8s-3.589-8-8-8-8 3.589-8 8 3.589 8 8 8zm-1-12h2v8h-2v-8zm0-4h2v2h-2v-2z" />
        <path d="M12,4.016c-4.411,0-8,3.589-8,8s3.589,8,8,8s8-3.589,8-8S16.411,4.016,12,4.016z M12,18.016c-3.309,0-6-2.691-6-6s2.691-6,6-6s6,2.691,6,6S15.309,18.016,12,18.016z" />
        <path d="M11 10.016h2v6h-2zM11 6.016h2v2h-2z" />
    </svg>
);
export const UploadIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
    </svg>
);
export const GenerateIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.624l.259 1.035L18 22.5l.843-.259a3.375 3.375 0 002.456-2.456L21.75 18l-1.035-.259a3.375 3.375 0 00-2.456-2.456L18 14.25l-.843.259a3.375 3.375 0 00-2.456 2.456L14.25 18l1.035.259a3.375 3.375 0 002.456 2.456z" />
    </svg>
);
export const RecordIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m12 7.5v-1.5a6 6 0 00-6-6M6 12v-1.5a6 6 0 016-6v0a6 6 0 016 6v1.5m-6 7.5a6 6 0 00-6-6" />
  </svg>
);
export const StopIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 7.5A2.25 2.25 0 017.5 5.25h9a2.25 2.25 0 012.25 2.25v9a2.25 2.25 0 01-2.25 2.25h-9a2.25 2.25 0 01-2.25-2.25v-9z" />
  </svg>
);
export const TypographyIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 3.75H6A2.25 2.25 0 003.75 6v1.5M16.5 3.75H18A2.25 2.25 0 0120.25 6v1.5m0 9V18A2.25 2.25 0 0118 20.25h-1.5m-9 0H6A2.25 2.25 0 013.75 18v-1.5M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75v10.5" />
  </svg>
);
export const ColorPaletteIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.998 15.998 0 011.622-3.385m5.043.025a15.998 15.998 0 001.622-3.385m3.388 1.62a15.998 15.998 0 00-1.622-3.385m-5.043-.025a15.998 15.998 0 01-3.388-1.621m7.704 4.042a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.998 15.998 0 011.622-3.385" />
  </svg>
);
export const EffectsIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
  </svg>
);
