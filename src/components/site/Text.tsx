import { Fragment } from "react";

const DIGIT_RUN = /([0-9٠-٩][0-9٠-٩,.]*(?:٪|%)?)/g;

/** Renders config copy, keeping every figure LTR and in the numeral font. */
export function T({ children }: { children: string }) {
  const parts = children.split(DIGIT_RUN);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="num">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** Multi-line config copy (one line per item). */
export function Lines({ children }: { children: string }) {
  const lines = children.split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className="block">
          <T>{line}</T>
        </span>
      ))}
    </>
  );
}
