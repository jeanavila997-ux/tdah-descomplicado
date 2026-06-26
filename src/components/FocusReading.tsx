import React from "react";

interface FocusReadingProps {
  text: string;
  isBionic?: boolean;
  className?: string;
}

export const FocusReading: React.FC<FocusReadingProps> = ({
  text,
  isBionic = false,
  className = ""
}) => {
  if (!isBionic) {
    return <span className={className}>{text}</span>;
  }

  // Split by words and whitespace so we preserve exact layout
  const tokens = text.split(/(\s+)/);

  return (
    <span className={`${className} bionic-reading transition-all duration-300`}>
      {tokens.map((token, index) => {
        // If token is pure whitespace, render it directly
        if (/^\s+$/.test(token)) {
          return <React.Fragment key={index}>{token}</React.Fragment>;
        }

        // Clean word to check alphanumeric length
        const wordClean = token.replace(/[^a-zA-Z0-9áàâãéèêíïóôõöúçñÁÀÂÃÉÈÊÍÏÓÔÕÖÚÇÑ]/g, "");
        if (wordClean.length <= 1) {
          return <React.Fragment key={index}>{token}</React.Fragment>;
        }

        // Calculate how many letters to bold (about 45%)
        const boldLength = Math.max(1, Math.ceil(token.length * 0.45));
        const boldPart = token.slice(0, boldLength);
        const restPart = token.slice(boldLength);

        return (
          <span key={index} className="inline font-sans">
            <strong className="font-semibold text-brand-text">{boldPart}</strong>
            <span className="font-normal text-brand-text/90">{restPart}</span>
          </span>
        );
      })}
    </span>
  );
};
