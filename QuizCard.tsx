"use client";

import { useState } from 'react';

export interface Question {
  question: string;
  answers: string[];
  correct: number;
}

interface QuizCardProps {
  questions: Question[];
  onComplete?: (score: number) => void;
}

/**
 * QuizCard rendert einen Satz von Multiple‑Choice‑Fragen und wertet sie aus. 
 * Nach dem Abschicken wird das Ergebnis angezeigt.
 */
export default function QuizCard({ questions, onComplete }: QuizCardProps) {
  const [selected, setSelected] = useState<(number | null)[]>(
    () => questions.map(() => null),
  );
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    const score = selected.reduce((acc, ans, idx) => acc + (ans === questions[idx].correct ? 1 : 0), 0);
    onComplete?.(score);
  };

  return (
    <div className="space-y-4">
      {questions.map((q, idx) => (
        <div key={idx} className="p-4 border border-gray-200 dark:border-gray-700 rounded">
          <p className="font-semibold mb-2">{q.question}</p>
          <ul className="space-y-1">
            {q.answers.map((ans, i) => (
              <li key={i} className="flex items-center">
                <input
                  type="radio"
                  id={`q${idx}_a${i}`}
                  name={`q${idx}`}
                  disabled={submitted}
                  checked={selected[idx] === i}
                  onChange={() => {
                    setSelected((prev) => {
                      const next = [...prev];
                      next[idx] = i;
                      return next;
                    });
                  }}
                  className="mr-2"
                />
                <label htmlFor={`q${idx}_a${i}`} className="cursor-pointer">
                  {ans}
                </label>
              </li>
            ))}
          </ul>
          {submitted && (
            <p className={selected[idx] === q.correct ? 'text-green-600 mt-2' : 'text-red-600 mt-2'}>
              {selected[idx] === q.correct ? 'Richtig!' : `Falsch – korrekt wäre “${q.answers[q.correct]}”`}
            </p>
          )}
        </div>
      ))}
      {!submitted && (
        <button
          type="button"
          onClick={handleSubmit}
          className="px-4 py-2 bg-accent text-white rounded hover:bg-accent/80 transition"
        >
          Quiz abschließen
        </button>
      )}
      {submitted && (
        <p className="font-medium">
          Dein Ergebnis: {selected.filter((ans, idx) => ans === questions[idx].correct).length} / {questions.length}
        </p>
      )}
    </div>
  );
}