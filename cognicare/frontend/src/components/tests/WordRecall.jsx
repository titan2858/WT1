import { useState, useEffect, useCallback } from "react";
import { TestProgressHeader } from "../shared/UI";
import { CheckCircle } from "lucide-react";

const WORDS = ["APPLE", "TABLE", "RIVER", "PENCIL", "CLOUD"];
const SHOW_MS = 2500;

export default function WordRecall({ onComplete, testIndex, totalTests }) {
  const [phase, setPhase] = useState("encoding"); // encoding | distractor | recall | done
  const [wordIdx, setWordIdx] = useState(0);
  const [countdown, setCountdown] = useState(10);
  const [recalled, setRecalled] = useState("");
  const [started] = useState(Date.now());

  // Encoding phase — show each word
  useEffect(() => {
    if (phase !== "encoding") return;
    if (wordIdx >= WORDS.length) {
      setPhase("distractor");
      return;
    }
    const t = setTimeout(() => setWordIdx(i => i + 1), SHOW_MS);
    return () => clearTimeout(t);
  }, [phase, wordIdx]);

  // Distractor countdown
  useEffect(() => {
    if (phase !== "distractor") return;
    if (countdown <= 0) { setPhase("recall"); return; }
    const t = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, countdown]);

  const handleSubmit = useCallback(() => {
    const typed = recalled.toUpperCase().split(/[\s,]+/).filter(Boolean);
    const score = typed.filter(w => WORDS.includes(w)).length;
    const time = Math.round((Date.now() - started) / 1000);
    onComplete({ score, maxScore: 5, timeTaken: time, responses: [{ recalled: typed, correct: WORDS }] });
  }, [recalled, started, onComplete]);

  return (
    <div className="page-enter">
      <TestProgressHeader current={testIndex + 1} total={totalTests} testName="Word Recall" />

      <div className="card max-w-lg mx-auto text-center">

        {phase === "encoding" && (
          <>
            <p className="text-slate-500 mb-8 text-sm">
              Remember these words. They'll be shown one at a time for {SHOW_MS / 1000} seconds each.
            </p>
            {wordIdx < WORDS.length ? (
              <div className="py-12">
                <div className="text-5xl font-display font-bold text-brand-600 animate-fade-in mb-4">
                  {WORDS[wordIdx]}
                </div>
                <div className="flex gap-2 justify-center mt-6">
                  {WORDS.map((_, i) => (
                    <div key={i} className={`h-2 w-8 rounded-full ${i <= wordIdx ? "bg-brand-500" : "bg-slate-200"}`} />
                  ))}
                </div>
              </div>
            ) : (
              <p className="py-12 text-slate-500">All words shown!</p>
            )}
          </>
        )}

        {phase === "distractor" && (
          <>
            <p className="text-slate-500 mb-4 text-sm">Count down from 10 while we wait...</p>
            <div className="text-8xl font-display font-bold text-slate-700 py-10 animate-pulse-soft">
              {countdown}
            </div>
            <p className="text-xs text-slate-400">Distractor task before recall</p>
          </>
        )}

        {phase === "recall" && (
          <>
            <p className="text-lg font-semibold text-slate-700 mb-2">What words do you remember?</p>
            <p className="text-slate-500 text-sm mb-6">Type all the words you can recall. Separate with commas or spaces.</p>
            <textarea
              className="input min-h-[100px] resize-none text-center text-lg"
              placeholder="APPLE, TABLE, ..."
              value={recalled}
              onChange={e => setRecalled(e.target.value)}
              autoFocus
            />
            <button onClick={handleSubmit} className="btn-primary w-full mt-4">
              Submit Answers
            </button>
          </>
        )}
      </div>

      <p className="text-center text-xs text-slate-400 mt-4">
        {phase === "encoding" && "Memorize all 5 words carefully."}
        {phase === "distractor" && "Short break before recall test."}
        {phase === "recall" && "Type every word you can remember from the list."}
      </p>
    </div>
  );
}
