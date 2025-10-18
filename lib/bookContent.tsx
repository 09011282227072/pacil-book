import React from 'react';
import { Highlight } from '../types';

const generateLoremIpsum = (paragraphs: number): string => {
    const lorem = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";
    return Array(paragraphs).fill(lorem).join('\n\n');
};

const fullTextContent = `Bab 1: Pengantar Pengolahan Citra Digital

${generateLoremIpsum(5)}

Sub-bab 1.1: Sejarah dan Aplikasi

${generateLoremIpsum(8)}

Bab 2: Representasi Citra Digital

${generateLoremIpsum(10)}

Sub-bab 2.1: Model Warna

${generateLoremIpsum(12)}
"Representasi citra adalah fondasi dari semua operasi pengolahan citra." - Dr. Anita S.
${generateLoremIpsum(5)}

Bab 3: Transformasi Citra

${generateLoremIpsum(15)}

Sub-bab 3.1: Transformasi Fourier

${generateLoremIpsum(10)}

Sub-bab 3.2: Transformasi Wavelet

${generateLoremIpsum(10)}

Bab 4: Restorasi dan Peningkatan Citra

${generateLoremIpsum(20)}

Bab 5: Segmentasi Citra

${generateLoremIpsum(25)}
`;

export const bookContentStrings: { [key: string]: string } = {};
// Populate existing books
for (let i = 1; i <= 18; i++) {
    bookContentStrings[`${i}`] = fullTextContent;
}
// Populate dynamically added books (assuming they follow a pattern)
// This is a placeholder, a real app would fetch content from a source.
for (let i = 19; i <= 100; i++) {
    const key = `book-${1721950000000 + i}`; // Mock a potential dynamic ID
    bookContentStrings[key] = fullTextContent;
}


// Function to split text into pages without breaking words
export const paginateContent = (text: string, charsPerPage: number): string[] => {
    if (!text) return [''];
    const pages = [];
    let remainingText = text.trim();

    while (remainingText.length > 0) {
        if (remainingText.length <= charsPerPage) {
            pages.push(remainingText);
            break;
        }

        let pageCut = remainingText.substring(0, charsPerPage);
        let lastSpace = pageCut.lastIndexOf(' ');
        let lastNewline = pageCut.lastIndexOf('\n');
        
        // Prefer to cut at a newline for better paragraph flow
        let cutIndex = Math.max(lastSpace, lastNewline);

        if (cutIndex > 0) {
            pageCut = pageCut.substring(0, cutIndex);
        }

        pages.push(pageCut);
        remainingText = remainingText.substring(pageCut.length).trim();
    }
    return pages.length > 0 ? pages : [''];
};

// Function to render text with precise, colored highlights and search results
export const renderContentWithHighlights = (
    pageText: string,
    pageStartIndex: number,
    highlights: Highlight[] | undefined,
    onRemoveHighlight: (highlightId: string) => void,
    searchQuery: string
): React.ReactNode => {
    if (!pageText) return null;

    const processSegment = (text: string, offset: number): React.ReactNode[] => {
        type Marker = {
            index: number;
            type: 'start' | 'end';
            payload: Highlight | { type: 'search'; query: string };
        };

        const segmentEndIndex = offset + text.length;
        const markers: Marker[] = [];

        // 1. Add markers for search query
        if (searchQuery) {
            const regex = new RegExp(searchQuery, 'gi');
            let match;
            while ((match = regex.exec(text)) !== null) {
                markers.push({ index: match.index, type: 'start', payload: { type: 'search', query: searchQuery } });
                markers.push({ index: match.index + match[0].length, type: 'end', payload: { type: 'search', query: searchQuery } });
            }
        }

        // 2. Add markers for user highlights
        if (highlights) {
            highlights.forEach(h => {
                if (h.start < segmentEndIndex && h.end > offset) {
                    const start = Math.max(0, h.start - offset);
                    const end = Math.min(text.length, h.end - offset);
                    if (start < end) {
                        markers.push({ index: start, type: 'start', payload: h });
                        markers.push({ index: end, type: 'end', payload: h });
                    }
                }
            });
        }

        if (markers.length === 0) return [text];

        markers.sort((a, b) => a.index - b.index || (a.type === 'end' ? -1 : 1));

        const result: React.ReactNode[] = [];
        let lastIndex = 0;
        const activeStack: (Highlight | { type: 'search' })[] = [];

        markers.forEach(({ index, type, payload }) => {
            if (index > lastIndex) {
                const chunk = text.substring(lastIndex, index);
                if (activeStack.length > 0) {
                    const top = activeStack[activeStack.length - 1];
                    if ('color' in top) { // It's a user highlight
                        result.push(
                            <mark
                                key={`${top.id}-${lastIndex}`}
                                className={`${top.color} bg-opacity-60 dark:bg-opacity-40 mx-px px-0.5 rounded`}
                            >{chunk}</mark>
                        );
                    } else { // It's a search highlight
                        result.push(<mark key={`search-${lastIndex}`} className="bg-blue-300 bg-opacity-70 dark:bg-blue-500/50">{chunk}</mark>);
                    }
                } else {
                    result.push(chunk);
                }
            }
            if (type === 'start') {
                activeStack.push(payload);
            } else {
                const idx = activeStack.lastIndexOf(payload);
                if (idx > -1) activeStack.splice(idx, 1);
            }
            lastIndex = index;
        });

        if (lastIndex < text.length) {
            result.push(text.substring(lastIndex));
        }

        return result;
    };
    
    const paragraphs = pageText.split('\n');
    let charOffset = pageStartIndex;

    return paragraphs.map((p, i) => {
        if (p.trim() === '') return null;
        const nodes = processSegment(p, charOffset);
        charOffset += p.length + 1; // +1 for the newline character
        return <p key={i} className="mb-4">{nodes}</p>;
    });
};