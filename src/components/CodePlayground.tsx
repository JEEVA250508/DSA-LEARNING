import { useEffect, useState } from 'react';
import { Play, RotateCcw, Copy, Check, Terminal, Code2 } from 'lucide-react';
import { CodeLanguage, LanguageMode, LanguageProgram } from '../types/dsa';

interface CodePlaygroundProps {
  topicId: string;
  programs: Record<CodeLanguage, LanguageProgram>;
  codeLanguage: CodeLanguage;
  onChangeCodeLanguage: (lang: CodeLanguage) => void;
  languageMode: LanguageMode;
}

function simulateExecution(topicId: string, code: string, defaultOutput: string): string {
  // Parse array literals like [14, 33, 27, ...] or {14, 33, 27, ...} from edited code
  const arrMatch = code.match(/[\[{]\s*(-?\d+(?:\s*,\s*-?\d+)+)\s*[\]}]/);
  const parsedArr = arrMatch
    ? arrMatch[1].split(',').map((s) => parseInt(s.trim(), 10)).filter((n) => !Number.isNaN(n))
    : null;

  const strMatch = code.match(/word\s*=\s*"([^"]+)"/);
  const parsedWord = strMatch ? strMatch[1] : null;

  // Target detection in function calls or variables
  const targetMatch = code.match(/(?:linear_?[Ss]earch|binary_?[Ss]earch)\([^,]+,\s*(?:\d+\s*,\s*)?(-?\d+)\)/);
  const parsedTarget = targetMatch ? parseInt(targetMatch[1], 10) : null;

  try {
    if (topicId === 'dsa-fundamentals' && parsedArr) {
      const total = parsedArr.reduce((a, b) => a + b, 0);
      const highest = Math.max(...parsedArr);
      return `Total: ${total}\nHighest: ${highest}`;
    }
    if (topicId === 'arrays' && parsedArr) {
      const idx2 = parsedArr[2] ?? parsedArr[0];
      const rev = [...parsedArr].reverse();
      return `Index 2: ${idx2}\nReversed: [${rev.join(', ')}]`;
    }
    if (topicId === 'strings' && parsedWord) {
      const clean = parsedWord;
      const rev = clean.split('').reverse().join('');
      const isPal = clean === rev;
      return `${clean} is palindrome: ${isPal ? (code.includes('def ') ? 'True' : 'true') : (code.includes('def ') ? 'False' : 'false')}`;
    }
    if (topicId === 'linear-search' && parsedArr && parsedTarget !== null) {
      const idx = parsedArr.indexOf(parsedTarget);
      return `Found at index: ${idx}`;
    }
    if (topicId === 'binary-search' && parsedArr && parsedTarget !== null) {
      const sorted = [...parsedArr].sort((a, b) => a - b);
      let l = 0;
      let r = sorted.length - 1;
      let found = -1;
      while (l <= r) {
        const mid = l + Math.floor((r - l) / 2);
        if (sorted[mid] === parsedTarget) {
          found = mid;
          break;
        }
        if (sorted[mid] < parsedTarget) l = mid + 1;
        else r = mid - 1;
      }
      return `Found at index: ${found}`;
    }
    if ((topicId === 'bubble-sort' || topicId === 'selection-sort' || topicId === 'insertion-sort') && parsedArr) {
      const sorted = [...parsedArr].sort((a, b) => a - b);
      return code.includes('cout') ? sorted.join(' ') : `[${sorted.join(', ')}]`;
    }
    if (topicId === 'basic-time-complexity' && parsedArr) {
      const first = parsedArr[0];
      const total = parsedArr.reduce((a, b) => a + b, 0);
      const pairs = (parsedArr.length * (parsedArr.length - 1)) / 2;
      return code.includes('def ') ? `(${first}, ${total}, ${pairs})` : `${first} ${total} ${pairs}`;
    }
    if (topicId === 'basic-space-complexity' && parsedArr) {
      const sum = parsedArr.reduce((a, b) => a + b, 0);
      const sq = parsedArr.map((x) => x * x);
      return code.includes('cout')
        ? `Sum O(1) space: ${sum}\nSquares O(n) space: ${sq.join(' ')}`
        : `Sum O(1) space: ${sum}\nSquares O(n) space: [${sq.join(', ')}]`;
    }
  } catch {
    return defaultOutput;
  }

  return defaultOutput;
}

export default function CodePlayground({
  topicId,
  programs,
  codeLanguage,
  onChangeCodeLanguage,
  languageMode,
}: CodePlaygroundProps) {
  const activeProgram = programs[codeLanguage];
  const [editedCode, setEditedCode] = useState(activeProgram.code);
  const [output, setOutput] = useState(activeProgram.output);
  const [activeLine, setActiveLine] = useState<number | null>(
    activeProgram.lineExplanations[0]?.lineNumber ?? null,
  );
  const [copied, setCopied] = useState(false);
  const [hasRun, setHasRun] = useState(false);

  useEffect(() => {
    setEditedCode(activeProgram.code);
    setOutput(activeProgram.output);
    setActiveLine(activeProgram.lineExplanations[0]?.lineNumber ?? null);
    setHasRun(false);
  }, [topicId, codeLanguage, activeProgram]);

  const handleRun = () => {
    const simulated = simulateExecution(topicId, editedCode, activeProgram.output);
    setOutput(simulated);
    setHasRun(true);
  };

  const handleReset = () => {
    setEditedCode(activeProgram.code);
    setOutput(activeProgram.output);
    setHasRun(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(editedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const lines = editedCode.split('\n');

  return (
    <div className="space-y-6">
      {/* Step 6: Program & Interactive Coding Playground */}
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d0d12]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 bg-[#121218] px-4 py-3">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 lp-text" />
            <span className="font-display text-sm font-semibold text-white">
              Interactive Coding Playground
            </span>
          </div>

          {/* Python / Java / C++ Language Tabs */}
          <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#09090d] p-1">
            {(['python', 'java', 'cpp'] as CodeLanguage[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onChangeCodeLanguage(lang)}
                className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition whitespace-nowrap shrink-0 ${
                  codeLanguage === lang
                    ? 'lp-btn'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {lang === 'python' ? 'Python' : lang === 'java' ? 'Java' : 'C++'}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#171720] px-3 py-1.5 text-xs font-medium text-zinc-300 transition lp-border-hover hover:text-white whitespace-nowrap shrink-0"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#171720] px-3 py-1.5 text-xs font-medium text-zinc-300 transition lp-border-hover hover:text-white whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
            <button
              type="button"
              onClick={handleRun}
              className="flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition lp-btn whitespace-nowrap shrink-0"
            >
              <Play className="h-3.5 w-3.5" /> Run Code
            </button>
          </div>
        </div>

        {/* Editable Code Area + Line Highlight Gutter */}
        <div className="grid lg:grid-cols-12">
          <div
            data-cursor="code"
            className="relative border-b border-white/8 bg-[#08080c] lg:col-span-7 lg:border-b-0 lg:border-r"
          >
            <div className="flex items-center justify-between border-b border-white/5 px-4 py-2 text-[11px] text-zinc-500">
              <span>Edit arrays, strings, or targets directly and click Run Code</span>
              <span className="font-mono">{lines.length} lines</span>
            </div>
            <div className="flex font-mono text-xs leading-6">
              <div
                aria-hidden="true"
                className="select-none border-r border-white/5 bg-[#0b0b10] px-3 py-3 text-right text-zinc-600 tabular-nums"
              >
                {lines.map((_, i) => (
                  <div
                    key={i}
                    className={
                      activeLine === i + 1 ? 'font-bold lp-text' : ''
                    }
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
              <textarea
                value={editedCode}
                onChange={(e) => setEditedCode(e.target.value)}
                spellCheck={false}
                rows={Math.max(11, lines.length + 1)}
                aria-label={`${codeLanguage} code editor`}
                className="w-full resize-y bg-transparent p-3 font-mono text-xs leading-6 text-zinc-100 focus:outline-none"
              />
            </div>
          </div>

          {/* Step 7: Line-by-Line Explanation */}
          <div className="bg-[#0d0d12] p-4 lg:col-span-5">
            <h5 className="mb-3 font-display text-xs font-semibold tracking-wide text-zinc-300">
              Line-by-Line Explanation
            </h5>
            <div className="max-h-[280px] space-y-2 overflow-y-auto pr-1">
              {activeProgram.lineExplanations.map((item) => {
                const isSelected = activeLine === item.lineNumber;
                return (
                  <button
                    key={`${item.lineNumber}-${item.code}`}
                    type="button"
                    onClick={() => setActiveLine(item.lineNumber)}
                    className={`w-full rounded-lg border p-2.5 text-left transition ${
                      isSelected
                        ? 'lp-active-card'
                        : 'border-white/8 bg-[#13131a] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px]">
                      <span className="font-semibold lp-text tabular-nums">
                        L{item.lineNumber}
                      </span>
                      <span className="truncate text-zinc-200">{item.code.trim()}</span>
                    </div>
                    {(languageMode === 'en' || languageMode === 'both') && (
                      <p className="mt-1 text-xs text-zinc-300">{item.explanation.en}</p>
                    )}
                    {(languageMode === 'ta' || languageMode === 'both') && (
                      <p className="mt-0.5 text-xs text-zinc-400">{item.explanation.ta}</p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Step 8: Program Output */}
        <div className="border-t border-white/8 bg-[#09090d] p-4">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-300">
              <Terminal className="h-3.5 w-3.5 lp-text" />
              <span>Program Output</span>
            </div>
            {hasRun && (
              <span className="text-[11px] font-medium text-emerald-400">
                Executed successfully
              </span>
            )}
          </div>
          <pre
            data-cursor="code"
            className="overflow-x-auto rounded-lg border border-white/8 bg-[#050507] p-3 font-mono text-xs leading-relaxed text-emerald-300"
          >
            {output}
          </pre>
        </div>
      </div>
    </div>
  );
}
