
import React, { useState } from 'react';
import { StyleOptions, ControlPanelProps } from '../types';
import { FONTS, ANIMATIONS, GRADIENTS } from '../constants';
import { TypographyIcon, ColorPaletteIcon, EffectsIcon } from '../constants';

type Tab = 'Typography' | 'Color' | 'Effects';

const RightAside: React.FC<{ styleOptions: StyleOptions; setStyleOptions: React.Dispatch<React.SetStateAction<StyleOptions>> }> = ({ styleOptions, setStyleOptions }) => {
  const [activeTab, setActiveTab] = useState<Tab>('Typography');
  
  const handleStyleChange = <K extends keyof StyleOptions>(key: K, value: StyleOptions[K]) => {
    setStyleOptions(prev => ({ ...prev, [key]: value }));
  };

  const TabButton: React.FC<{ tabName: Tab; icon: React.ReactNode }> = ({ tabName, icon }) => (
    <button
      onClick={() => setActiveTab(tabName)}
      className={`flex-1 flex flex-col items-center justify-center p-3 text-sm font-medium transition-colors duration-200 border-b-2 ${
        activeTab === tabName ? 'text-cyan-400 border-cyan-400' : 'text-gray-400 border-transparent hover:text-white hover:bg-gray-700/50'
      }`}
      aria-label={tabName}
    >
      {icon}
      <span className="mt-1">{tabName}</span>
    </button>
  );

  const LabeledControl: React.FC<{ label: string, children: React.ReactNode, className?: string }> = ({ label, children, className }) => (
    <div className={className}>
        <label className="text-sm font-medium text-gray-400 block mb-1.5">{label}</label>
        {children}
    </div>
  );

  const renderPanel = () => {
    switch (activeTab) {
      case 'Typography':
        return (
          <div className="space-y-4">
            <LabeledControl label="Font Family">
              <select value={styleOptions.fontFamily} onChange={(e) => handleStyleChange('fontFamily', e.target.value)} className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md text-sm focus:ring-cyan-500 focus:border-cyan-500">
                {FONTS.map(font => <option key={font} value={font} style={{fontFamily: font}}>{font}</option>)}
              </select>
            </LabeledControl>
            <LabeledControl label={`Font Size: ${styleOptions.fontSize}px`}>
              <input type="range" min="12" max="128" value={styleOptions.fontSize} onChange={(e) => handleStyleChange('fontSize', parseInt(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
            </LabeledControl>
            <LabeledControl label="Font Weight">
              <select value={styleOptions.fontWeight} onChange={(e) => handleStyleChange('fontWeight', parseInt(e.target.value))} className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md text-sm">
                <option value="400">Normal</option>
                <option value="700">Bold</option>
              </select>
            </LabeledControl>
            <LabeledControl label={`Letter Spacing: ${styleOptions.letterSpacing}px`}>
              <input type="range" min="-5" max="20" value={styleOptions.letterSpacing} onChange={(e) => handleStyleChange('letterSpacing', parseInt(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
            </LabeledControl>
          </div>
        );
      case 'Color':
        return (
          <div className="space-y-4">
            <div className="flex space-x-2">
              <button onClick={() => handleStyleChange('colorType', 'solid')} className={`flex-1 py-2 text-sm rounded ${styleOptions.colorType === 'solid' ? 'bg-cyan-600' : 'bg-gray-700'}`}>Solid</button>
              <button onClick={() => handleStyleChange('colorType', 'gradient')} className={`flex-1 py-2 text-sm rounded ${styleOptions.colorType === 'gradient' ? 'bg-cyan-600' : 'bg-gray-700'}`}>Gradient</button>
            </div>
            {styleOptions.colorType === 'solid' ? (
              <LabeledControl label="Text Color">
                <input type="color" value={styleOptions.color} onChange={(e) => handleStyleChange('color', e.target.value)} className="w-full h-10 p-1 bg-gray-700 border border-gray-600 rounded-md cursor-pointer" />
              </LabeledControl>
            ) : (
              <LabeledControl label="Text Gradient">
                  <div className="grid grid-cols-3 gap-2">
                      {GRADIENTS.map(g => (
                          <div key={g.name} className="relative group" onClick={() => handleStyleChange('gradient', g.class)}>
                              <div className={`w-full h-10 rounded-md cursor-pointer ${g.class} border-2 ${styleOptions.gradient === g.class ? 'border-cyan-400 ring-2 ring-cyan-400' : 'border-transparent'} transition-all`}></div>
                          </div>
                      ))}
                  </div>
              </LabeledControl>
            )}
          </div>
        );
      case 'Effects':
        return (
          <div className="space-y-4">
            <LabeledControl label="Text Align">
                <select value={styleOptions.textAlign} onChange={(e) => handleStyleChange('textAlign', e.target.value as 'left' | 'center' | 'right')} className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md text-sm">
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                </select>
            </LabeledControl>
            <LabeledControl label="Text Shadow">
                <input type="text" value={styleOptions.textShadow} onChange={(e) => handleStyleChange('textShadow', e.target.value)} placeholder="e.g., 2px 2px 4px #000000" className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md text-sm" />
            </LabeledControl>
            <LabeledControl label="Animation" className="flex flex-col">
              <div className="grid grid-cols-2 gap-2 mt-1 max-h-96 overflow-y-auto pr-2">
                  {ANIMATIONS.map(anim => (
                      <button key={anim.name} onClick={() => handleStyleChange('animation', anim.class)} className={`p-3 text-sm text-center rounded-md transition-colors duration-200 ${styleOptions.animation === anim.class ? 'bg-cyan-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>
                          {anim.name}
                      </button>
                  ))}
              </div>
            </LabeledControl>
          </div>
        );
      default: return null;
    }
  };

  return (
    <aside className="w-96 bg-gray-900/80 backdrop-blur-sm flex flex-col">
      <div className="flex border-b border-gray-700">
        <TabButton tabName="Typography" icon={<TypographyIcon className="w-6 h-6"/>} />
        <TabButton tabName="Color" icon={<ColorPaletteIcon className="w-6 h-6"/>} />
        <TabButton tabName="Effects" icon={<EffectsIcon className="w-6 h-6"/>} />
      </div>
      <div className="p-6 overflow-y-auto flex-1">
        {renderPanel()}
      </div>
    </aside>
  );
};

export default RightAside;
