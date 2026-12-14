export interface IndexedWord {
  key: string;
  word: string;
  index: number;
}

export interface IndexedLine {
  lineKey: string;
  isItalic: boolean;
  words: IndexedWord[];
}

/**
 * Splits manifesto lines into globally indexed words, marking the final line
 * for italic editorial serif styling.
 */
export function buildManifestoLines(lines: readonly string[]): {
  indexedLines: IndexedLine[];
  totalWords: number;
} {
  let cursor = 0;
  const indexedLines = lines.map((line, lineIdx) => {
    const tokens = line.split(/\s+/).filter(Boolean);
    const words = tokens.map((word) => {
      const entry: IndexedWord = {
        key: `${lineIdx}-${cursor}-${word}`,
        word,
        index: cursor,
      };
      cursor += 1;
      return entry;
    });
    return {
      lineKey: `${lineIdx}-${line}`,
      isItalic: lineIdx === lines.length - 1,
      words,
    };
  });
  return { indexedLines, totalWords: cursor };
}
