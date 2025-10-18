import React from 'react';
import { CheckIcon, EraserIcon } from './icons';

type Tool = string | null;

interface HighlightToolsProps {
  onSelectTool: (tool: string) => void;
  activeTool: Tool;
}

const highlightColors = [
  { name: 'yellow', class: 'bg-yellow-300', ring: 'ring-yellow-400' },
  { name: 'green', class: 'bg-green-300', ring: 'ring-green-400' },
  { name: 'blue', class: 'bg-blue-300', ring: 'ring-blue-400' },
  { name: 'pink', class: 'bg-pink-300', ring: 'ring-pink-400' },
  { name: 'purple', class: 'bg-purple-300', ring: 'ring-purple-400' },
];

const HighlightTools: React.FC<HighlightToolsProps> = ({ onSelectTool, activeTool }) => {
  return (
    <div className="absolute right-0 mt-2 w-auto bg-white dark:bg-gray-900 rounded-lg shadow-xl border dark:border-gray-700 p-2 z-10">
      <div className="flex items-center space-x-2">
        {highlightColors.map(color => (
          <button
            key={color.name}
            onClick={() => onSelectTool(color.class)}
            className={`w-7 h-7 rounded-full ${color.class} border-2 border-white/50 dark:border-gray-900/50 transition-transform hover:scale-110 flex items-center justify-center ${activeTool === color.class ? `ring-2 ${color.ring} ring-offset-2 ring-offset-white dark:ring-offset-gray-900` : ''}`}
            title={`Sorot ${color.name}`}
          >
            {activeTool === color.class && <CheckIcon className="w-4 h-4 text-black/60" />}
          </button>
        ))}
        <div className="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-1"></div>
        <button
          onClick={() => onSelectTool('erase')}
          className={`w-7 h-7 rounded-full bg-gray-200 dark:bg-gray-700 border-2 border-white/50 dark:border-gray-900/50 transition-transform hover:scale-110 flex items-center justify-center ${activeTool === 'erase' ? 'ring-2 ring-gray-500 ring-offset-2 ring-offset-white dark:ring-offset-gray-900' : ''}`}
          title="Hapus Sorotan"
        >
          <EraserIcon className="w-4 h-4 text-gray-800 dark:text-gray-200" />
        </button>
      </div>
    </div>
  );
};

export default HighlightTools;