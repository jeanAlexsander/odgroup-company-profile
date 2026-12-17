import type { CSSProperties } from "react";

// A word moves as a unit while its letters fade in separately.
export function Word({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <span className="motion-word" aria-hidden="true" style={{ "--start": start } as CSSProperties}>
      {Array.from(text, (letter, index) => (
        <span key={index} style={{ "--char": index } as CSSProperties}>{letter}</span>
      ))}
    </span>
  );
}

export function Letters({ text, start = 0 }: { text: string; start?: number }) {
  let offset = start;
  return (
    <>
      <span className="visually-hidden">{text}</span>
      {text.split(/(\s+)/).map((word, index) => {
        if (!word.trim()) return word;
        const position = offset;
        offset += word.length;
        return (
          <Word key={index} text={word} start={position} />
        );
      })}
    </>
  );
}
