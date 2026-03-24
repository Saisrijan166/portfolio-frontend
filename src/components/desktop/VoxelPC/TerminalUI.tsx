"use client";

import { Html } from "@react-three/drei";
import { useEffect, useState } from "react";
import { getOsName } from "@/lib/osName";

export default function TerminalUI({ zoomed }: { zoomed: boolean }) {
  const lines = [
    `Welcome to ${getOsName()} Portfolio`,
    "Loading projects...",
    "Initializing skills database...",
    "Ready!"
  ];

  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);

  useEffect(() => {
    if (!zoomed) {
      setDisplayedLines([]);
      setCurrentLine(0);
      setCurrentChar(0);
      return;
    }

    if (currentLine >= lines.length) return;

    const interval = setInterval(() => {
      const line = lines[currentLine];
      if (currentChar < line.length) {
        setDisplayedLines((prev) => {
          const newLines = [...prev];
          if (!newLines[currentLine]) newLines[currentLine] = "";
          newLines[currentLine] += line[currentChar];
          return newLines;
        });
        setCurrentChar((c) => c + 1);
      } else {
        // Move to next line after short delay
        clearInterval(interval);
        setTimeout(() => {
          setCurrentLine((l) => l + 1);
          setCurrentChar(0);
        }, 500);
      }
    }, 50); // typing speed

    return () => clearInterval(interval);
  }, [zoomed, currentChar, currentLine]);

  if (!zoomed) return null;

  return (
    <Html position={[0, 0, 0.27]} center>
      <div
        style={{
          width: "400px",
          height: "250px",
          background: "black",
          color: "#00ff00",
          fontFamily: "monospace",
          fontSize: "14px",
          padding: "10px",
          overflowY: "auto",
          border: "2px solid #0f0",
          borderRadius: "4px",
          whiteSpace: "pre-wrap",
        }}
      >
        {displayedLines.map((line, idx) => (
          <div key={idx}>{line}</div>
        ))}
        <span className="cursor">_</span>
      </div>
    </Html>
  );
}
