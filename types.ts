
// FIX: Import React to resolve React.ReactNode type
import React from 'react';

export interface LyricLine {
  text: string;
  duration: number;
}

export interface StyleOptions {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  color: string;
  gradient: string;
  colorType: 'solid' | 'gradient';
  textAlign: 'left' | 'center' | 'right';
  animation: string;
  textShadow: string;
  letterSpacing: number;
}

export interface Background {
  type: 'image' | 'video' | 'gradient';
  value: string;
}

export interface ControlPanelProps {
  title: string;
  children: React.ReactNode;
}