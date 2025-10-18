import React, { useRef, useEffect } from 'react';
import { Highlight, ReadingPreferences } from '../types';
import { renderContentWithHighlights } from '../lib/bookContent';

interface PageProps {
  pageText: string;
  pageStartIndex: number;
  highlights?: Highlight[] | undefined;
  preferences?: ReadingPreferences;
  onSelection?: () => void;
  activeTool?: string | null;
  onRemoveHighlight?: (highlightId: string) => void;
  searchQuery?: string;
  isFlipping?: boolean;
  flipDirection?: 'left' | 'right';
  onFlipComplete?: () => void;
}

const Page: React.FC<PageProps> = ({
  pageText,
  pageStartIndex,
  highlights,
  preferences,
  onSelection,
  activeTool,
  onRemoveHighlight,
  searchQuery,
  isFlipping,
  flipDirection,
  onFlipComplete,
}) => {
  const pageRef = useRef<HTMLDivElement>(null);

  const handleMouseUp = () => {
    if (activeTool && onSelection) {
      onSelection();
    }
  };
  
  useEffect(() => {
    const node = pageRef.current;
    if (node && onFlipComplete) {
      const handleAnimationEnd = () => {
        onFlipComplete();
      };
      
      node.addEventListener('animationend', handleAnimationEnd);
      return () => {
        node.removeEventListener('animationend', handleAnimationEnd);
      };
    }
  }, [onFlipComplete]);
  
  const animationClass = isFlipping
    ? (flipDirection === 'right' ? 'animate-page-flip-right' : 'animate-page-flip-left')
    : '';
  
  const cursorClass = activeTool === 'erase' ? 'cursor-cell' : 'select-text';

  return (
    <div
      ref={pageRef}
      onMouseUp={handleMouseUp}
      className={`w-full h-full bg-white dark:bg-gray-800 p-8 overflow-hidden page-container ${animationClass} ${cursorClass}`}
      style={{
        transformOrigin: flipDirection === 'right' ? 'left center' : 'right center',
        fontFamily: preferences?.fontFamily === 'serif' ? 'Cormorant Garamond, serif' : 'Inter, sans-serif',
        fontSize: `${preferences?.fontSize}px`,
        lineHeight: 1.7
      }}
    >
      <div className="page-face w-full h-full">
        {renderContentWithHighlights(pageText || '', pageStartIndex, highlights, onRemoveHighlight || (() => {}), searchQuery || '')}
      </div>
    </div>
  );
};

export default Page;