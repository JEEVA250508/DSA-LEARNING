import { useEffect, useMemo, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, RotateCcw } from 'lucide-react';
import { LanguageMode, VisualizationConfig } from '../../types/dsa';

export interface VizFrame {
  values: number[];
  labels?: string[];
  activeIndices: number[];
  compareIndices?: number[];
  sortedIndices?: number[];
  foundIndex?: number;
  low?: number;
  mid?: number;
  high?: number;
  noteEn: string;
  noteTa: string;
}

interface Visualizer2DProps {
  config: VisualizationConfig;
  languageMode: LanguageMode;
  onFrameChange?: (frame: VizFrame) => void;
}

function buildFrames(
  mode: VisualizationConfig['mode'],
  data: number[],
  target: number,
  text: string,
): VizFrame[] {
  const arr = [...data];
  const frames: VizFrame[] = [];

  if (mode === 'fundamentals') {
    let sum = 0;
    let max = arr[0] ?? 0;
    frames.push({
      values: [...arr],
      activeIndices: [],
      noteEn: `Loaded ${arr.length} values into sequential memory slots. Ready to compute sum and max.`,
      noteTa: `${arr.length} மதிப்புகள் நினைவகப் பெட்டிகளில் ஏற்றப்பட்டுள்ளன. கூட்டுத்தொகை மற்றும் பெரிய மதிப்பைக் கணக்கிடத் தயார்.`,
    });
    for (let i = 0; i < arr.length; i++) {
      sum += arr[i];
      if (arr[i] > max) max = arr[i];
      frames.push({
        values: [...arr],
        activeIndices: [i],
        sortedIndices: Array.from({ length: i }, (_, k) => k),
        noteEn: `Step ${i + 1}: Read slot[${i}] = ${arr[i]} -> Running Total = ${sum}, Max = ${max}.`,
        noteTa: `படி ${i + 1}: slot[${i}] = ${arr[i]} படிக்கப்பட்டது -> கூட்டுத்தொகை = ${sum}, பெரியது = ${max}.`,
      });
    }
    return frames;
  }

  if (mode === 'array') {
    frames.push({
      values: [...arr],
      activeIndices: [2 < arr.length ? 2 : 0],
      noteEn: `Direct O(1) index read at index ${2 < arr.length ? 2 : 0}: value = ${arr[2 < arr.length ? 2 : 0]}. Next: Two-pointer reversal.`,
      noteTa: `குறியீடு ${2 < arr.length ? 2 : 0}-இல் O(1) நேரடி வாசிப்பு = ${arr[2 < arr.length ? 2 : 0]}. அடுத்து: இரு சுட்டி தலைகீழ் மாற்றம்.`,
    });
    let l = 0;
    let r = arr.length - 1;
    const swapped: number[] = [];
    while (l < r) {
      frames.push({
        values: [...arr],
        activeIndices: [l, r],
        sortedIndices: [...swapped],
        noteEn: `Comparing outer pair: index ${l} (${arr[l]}) and index ${r} (${arr[r]}).`,
        noteTa: `இரு முனை ஜோடி: குறியீடு ${l} (${arr[l]}) மற்றும் குறியீடு ${r} (${arr[r]}).`,
      });
      [arr[l], arr[r]] = [arr[r], arr[l]];
      swapped.push(l, r);
      frames.push({
        values: [...arr],
        activeIndices: [l, r],
        sortedIndices: [...swapped],
        noteEn: `Swapped index ${l} and ${r}. Moving pointers inward.`,
        noteTa: `குறியீடுகள் ${l} மற்றும் ${r} இடமாற்றப்பட்டன. சுட்டிகள் உள்நோக்கி நகர்கின்றன.`,
      });
      l++;
      r--;
    }
    frames.push({
      values: [...arr],
      activeIndices: [],
      sortedIndices: arr.map((_, idx) => idx),
      noteEn: `Array reversed in-place with O(1) extra space!`,
      noteTa: `கூடுதல் இடமின்றி O(1) இடத்தில் வரிசை தலைகீழாக்கப்பட்டது!`,
    });
    return frames;
  }

  if (mode === 'string') {
    const chars = (text || 'RADAR').toUpperCase().split('');
    const charCodes = chars.map((c) => c.charCodeAt(0));
    frames.push({
      values: charCodes,
      labels: chars,
      activeIndices: [],
      noteEn: `Inspecting "${chars.join('')}" as ${chars.length} indexed characters.`,
      noteTa: `"${chars.join('')}" என்பது ${chars.length} எழுத்துக்களின் வரிசையாகப் பார்க்கப்படுகிறது.`,
    });
    let l = 0;
    let r = chars.length - 1;
    const matched: number[] = [];
    let isPal = true;
    while (l < r) {
      if (chars[l] === chars[r]) {
        matched.push(l, r);
        frames.push({
          values: charCodes,
          labels: chars,
          activeIndices: [l, r],
          sortedIndices: [...matched],
          noteEn: `Match: text[${l}] ('${chars[l]}') == text[${r}] ('${chars[r]}').`,
          noteTa: `பொருத்தம்: text[${l}] ('${chars[l]}') == text[${r}] ('${chars[r]}').`,
        });
      } else {
        isPal = false;
        frames.push({
          values: charCodes,
          labels: chars,
          activeIndices: [l, r],
          compareIndices: [l, r],
          noteEn: `Mismatch: text[${l}] ('${chars[l]}') != text[${r}] ('${chars[r]}') -> Not a palindrome.`,
          noteTa: `பொருந்தவில்லை: '${chars[l]}' != '${chars[r]}' -> பாலிண்ட்ரோம் அல்ல.`,
        });
        break;
      }
      l++;
      r--;
    }
    if (isPal) {
      frames.push({
        values: charCodes,
        labels: chars,
        activeIndices: [],
        sortedIndices: chars.map((_, i) => i),
        noteEn: `"${chars.join('')}" is a valid Palindrome!`,
        noteTa: `"${chars.join('')}" ஒரு சரியான பாலிண்ட்ரோம் ஆகும்!`,
      });
    }
    return frames;
  }

  if (mode === 'linear-search') {
    frames.push({
      values: [...arr],
      activeIndices: [],
      noteEn: `Starting Linear Search for target = ${target} from index 0.`,
      noteTa: `குறியீடு 0-இல் இருந்து இலக்கு ${target}-ஐ நேரியல் தேடல் மூலம் தேடத் தொடங்குகிறோம்.`,
    });
    let found = false;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === target) {
        frames.push({
          values: [...arr],
          activeIndices: [i],
          foundIndex: i,
          noteEn: `Match at index ${i}! arr[${i}] == ${target}. Returning ${i}.`,
          noteTa: `குறியீடு ${i}-இல் கிடைத்தது! arr[${i}] == ${target}. விடை: ${i}.`,
        });
        found = true;
        break;
      } else {
        frames.push({
          values: [...arr],
          activeIndices: [i],
          compareIndices: [i],
          noteEn: `Checked index ${i}: ${arr[i]} != ${target}. Advancing to index ${i + 1}.`,
          noteTa: `குறியீடு ${i}: ${arr[i]} != ${target}. அடுத்த குறியீட்டிற்குச் செல்கிறோம்.`,
        });
      }
    }
    if (!found) {
      frames.push({
        values: [...arr],
        activeIndices: [],
        noteEn: `Target ${target} not found after scanning all ${arr.length} elements -> Returns -1.`,
        noteTa: `அனைத்து ${arr.length} உறுப்புகளிலும் ${target} இல்லை -> விடை -1.`,
      });
    }
    return frames;
  }

  if (mode === 'binary-search') {
    const sorted = [...arr].sort((a, b) => a - b);
    let low = 0;
    let high = sorted.length - 1;
    frames.push({
      values: sorted,
      activeIndices: [],
      low,
      high,
      noteEn: `Sorted array ready. Searching for ${target} within [${low}, ${high}].`,
      noteTa: `வரிசைப்படுத்தப்பட்ட வரிசையில் [${low}, ${high}] வரம்பிற்குள் ${target}-ஐத் தேடுகிறோம்.`,
    });
    let found = false;
    while (low <= high) {
      const mid = low + Math.floor((high - low) / 2);
      frames.push({
        values: sorted,
        activeIndices: [mid],
        low,
        mid,
        high,
        noteEn: `low=${low}, high=${high} -> Checking mid=${mid} (value ${sorted[mid]}).`,
        noteTa: `low=${low}, high=${high} -> நடுக் குறியீடு mid=${mid} (மதிப்பு ${sorted[mid]}) சோதனை.`,
      });
      if (sorted[mid] === target) {
        frames.push({
          values: sorted,
          activeIndices: [mid],
          foundIndex: mid,
          low,
          mid,
          high,
          noteEn: `Found ${target} at index ${mid} in O(log n) steps!`,
          noteTa: `${target} மதிப்பு குறியீடு ${mid}-இல் O(log n) படிகளில் கிடைத்தது!`,
        });
        found = true;
        break;
      } else if (sorted[mid] < target) {
        low = mid + 1;
        frames.push({
          values: sorted,
          activeIndices: [],
          low,
          high,
          noteEn: `${sorted[mid]} < ${target}: Discard left half -> low becomes ${low}.`,
          noteTa: `${sorted[mid]} < ${target}: இடது பாதியை நீக்கி low = ${low} ஆக்குகிறோம்.`,
        });
      } else {
        high = mid - 1;
        frames.push({
          values: sorted,
          activeIndices: [],
          low,
          high,
          noteEn: `${sorted[mid]} > ${target}: Discard right half -> high becomes ${high}.`,
          noteTa: `${sorted[mid]} > ${target}: வலது பாதியை நீக்கி high = ${high} ஆக்குகிறோம்.`,
        });
      }
    }
    if (!found) {
      frames.push({
        values: sorted,
        activeIndices: [],
        noteEn: `low > high: ${target} is not in the array -> Returns -1.`,
        noteTa: `low > high: ${target} வரிசையில் இல்லை -> விடை -1.`,
      });
    }
    return frames;
  }

  if (mode === 'bubble-sort') {
    const n = arr.length;
    const sorted: number[] = [];
    frames.push({
      values: [...arr],
      activeIndices: [],
      noteEn: 'Bubble Sort ready: adjacent pairs will compare and larger values bubble right.',
      noteTa: 'Bubble Sort தயார்: பக்கத்து உறுப்புகள் ஒப்பிடப்பட்டு பெரியவை வலப்புறம் நகரும்.',
    });
    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      for (let j = 0; j < n - i - 1; j++) {
        frames.push({
          values: [...arr],
          activeIndices: [j, j + 1],
          compareIndices: [j, j + 1],
          sortedIndices: [...sorted],
          noteEn: `Pass ${i + 1}: Compare arr[${j}]=${arr[j]} and arr[${j + 1}]=${arr[j + 1]}.`,
          noteTa: `சுற்று ${i + 1}: arr[${j}]=${arr[j]} மற்றும் arr[${j + 1}]=${arr[j + 1]} ஒப்பீடு.`,
        });
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swapped = true;
          frames.push({
            values: [...arr],
            activeIndices: [j, j + 1],
            sortedIndices: [...sorted],
            noteEn: `Swapped! ${arr[j + 1]} moves toward the right.`,
            noteTa: `இடமாற்றம்! ${arr[j + 1]} வலப்புறம் நகர்கிறது.`,
          });
        }
      }
      sorted.push(n - 1 - i);
      if (!swapped) break;
    }
    frames.push({
      values: [...arr],
      activeIndices: [],
      sortedIndices: arr.map((_, i) => i),
      noteEn: 'Array is completely sorted!',
      noteTa: 'வரிசை முழுமையாக வரிசைப்படுத்தப்பட்டது!',
    });
    return frames;
  }

  if (mode === 'selection-sort') {
    const n = arr.length;
    const sorted: number[] = [];
    frames.push({
      values: [...arr],
      activeIndices: [],
      noteEn: 'Selection Sort ready: find minimum in unsorted suffix and swap once per pass.',
      noteTa: 'Selection Sort தயார்: மீதமுள்ளவற்றில் சிறியதைத் தேர்ந்தெடுத்து முன்னால் இடமாற்றுவோம்.',
    });
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        frames.push({
          values: [...arr],
          activeIndices: [minIdx],
          compareIndices: [j],
          sortedIndices: [...sorted],
          noteEn: `Pass ${i + 1}: Current min=${arr[minIdx]} (idx ${minIdx}), checking idx ${j} (${arr[j]}).`,
          noteTa: `சுற்று ${i + 1}: தற்போதைய சிறியது ${arr[minIdx]}, குறியீடு ${j} (${arr[j]}) சோதனை.`,
        });
        if (arr[j] < arr[minIdx]) {
          minIdx = j;
        }
      }
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      sorted.push(i);
      frames.push({
        values: [...arr],
        activeIndices: [i],
        sortedIndices: [...sorted],
        noteEn: `Placed ${arr[i]} at sorted index ${i}.`,
        noteTa: `${arr[i]} மதிப்பு சரியான இடமான ${i}-இல் வைக்கப்பட்டது.`,
      });
    }
    frames.push({
      values: [...arr],
      activeIndices: [],
      sortedIndices: arr.map((_, i) => i),
      noteEn: 'Selection Sort complete!',
      noteTa: 'Selection Sort முடிந்தது!',
    });
    return frames;
  }

  if (mode === 'insertion-sort') {
    const n = arr.length;
    frames.push({
      values: [...arr],
      activeIndices: [0],
      sortedIndices: [0],
      noteEn: `Index 0 (${arr[0]}) starts as the 1-element sorted prefix.`,
      noteTa: `குறியீடு 0 (${arr[0]}) ஆரம்ப வரிசையான பகுதியாக உள்ளது.`,
    });
    for (let i = 1; i < n; i++) {
      const key = arr[i];
      let j = i - 1;
      frames.push({
        values: [...arr],
        activeIndices: [i],
        sortedIndices: Array.from({ length: i }, (_, k) => k),
        noteEn: `Picked key = ${key} from index ${i}. Shifting larger values right.`,
        noteTa: `குறியீடு ${i}-இல் இருந்து key = ${key} எடுக்கப்பட்டது.`,
      });
      while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        arr[j] = key;
        frames.push({
          values: [...arr],
          activeIndices: [j],
          compareIndices: [j + 1],
          sortedIndices: Array.from({ length: i + 1 }, (_, k) => k),
          noteEn: `Shifted ${arr[j + 1]} right; key ${key} slides left to index ${j}.`,
          noteTa: `${arr[j + 1]} வலப்புறம் நகர்த்தப்பட்டது; ${key} இடப்புறம் செல்கிறது.`,
        });
        j--;
      }
    }
    frames.push({
      values: [...arr],
      activeIndices: [],
      sortedIndices: arr.map((_, i) => i),
      noteEn: 'Insertion Sort complete!',
      noteTa: 'Insertion Sort முடிந்தது!',
    });
    return frames;
  }

  // Fallback for time-complexity & space-complexity step frames
  return arr.map((_, idx) => ({
    values: [...arr],
    activeIndices: [idx],
    sortedIndices: Array.from({ length: idx + 1 }, (_, k) => k),
    noteEn: `Evaluating scale step ${idx + 1}: n = ${arr[idx]}.`,
    noteTa: `அளவு படி ${idx + 1}: n = ${arr[idx]} மதிப்பீடு.`,
  }));
}

export default function Visualizer2D({
  config,
  languageMode,
  onFrameChange,
}: Visualizer2DProps) {
  const [customArrayInput, setCustomArrayInput] = useState(config.initialData.join(', '));
  const [customTarget, setCustomTarget] = useState<number>(config.initialTarget ?? 42);
  const [customText, setCustomText] = useState<string>(config.initialText ?? 'RADAR');
  const [nScale, setNScale] = useState<number>(16);

  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(650);

  // Reset when topic changes
  useEffect(() => {
    setCustomArrayInput(config.initialData.join(', '));
    setCustomTarget(config.initialTarget ?? 42);
    setCustomText(config.initialText ?? 'RADAR');
    setStepIdx(0);
    setPlaying(false);
  }, [config]);

  const parsedData = useMemo(() => {
    const nums = customArrayInput
      .split(',')
      .map((s) => parseInt(s.trim(), 10))
      .filter((n) => !Number.isNaN(n) && n >= 0 && n <= 999)
      .slice(0, 10);
    return nums.length >= 3 ? nums : config.initialData;
  }, [customArrayInput, config.initialData]);

  const frames = useMemo(
    () => buildFrames(config.mode, parsedData, customTarget, customText),
    [config.mode, parsedData, customTarget, customText],
  );

  const safeStep = Math.min(stepIdx, Math.max(0, frames.length - 1));
  const currentFrame = frames[safeStep];

  useEffect(() => {
    if (currentFrame && onFrameChange) {
      onFrameChange(currentFrame);
    }
  }, [currentFrame, onFrameChange]);

  useEffect(() => {
    if (!playing) return;
    if (safeStep >= frames.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, frames.length - 1));
    }, speedMs);
    return () => window.clearTimeout(timer);
  }, [playing, safeStep, frames.length, speedMs]);

  const isComplexityChart =
    config.mode === 'time-complexity' || config.mode === 'space-complexity';

  const maxVal = Math.max(...currentFrame.values, 1);

  return (
    <div
      data-cursor="viz-2d"
      className="rounded-xl border border-white/10 bg-[#0d0d12] p-5"
    >
      {/* Top Toolbar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/8 pb-4">
        <div>
          <h4 className="font-display text-base font-semibold text-white">
            Interactive 2D Visualization
          </h4>
          <p className="mt-0.5 text-xs text-zinc-400">
            {languageMode === 'ta'
              ? config.description.ta
              : config.description.en}
          </p>
        </div>

        {!isComplexityChart && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx((s) => Math.max(0, s - 1));
              }}
              disabled={safeStep === 0}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#14141b] text-zinc-200 transition lp-border-hover hover:text-white disabled:opacity-40"
              aria-label="Previous step"
            >
              <SkipBack className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                if (safeStep >= frames.length - 1) setStepIdx(0);
                setPlaying((p) => !p);
              }}
              className="flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition lp-btn whitespace-nowrap shrink-0"
            >
              {playing ? (
                <>
                  <Pause className="h-3.5 w-3.5" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" /> {safeStep >= frames.length - 1 ? 'Replay' : 'Play'}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx((s) => Math.min(frames.length - 1, s + 1));
              }}
              disabled={safeStep >= frames.length - 1}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#14141b] text-zinc-200 transition lp-border-hover hover:text-white disabled:opacity-40"
              aria-label="Next step"
            >
              <SkipForward className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx(0);
              }}
              className="flex h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-[#14141b] px-3 text-xs font-medium text-zinc-300 transition lp-border-hover hover:text-white whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        )}
      </div>

      {/* Stage Area */}
      {config.mode === 'time-complexity' ? (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-white/8 bg-[#121218] px-4 py-3">
            <label className="flex items-center gap-3 text-xs font-medium text-zinc-300">
              <span>Input Size (n):</span>
              <input
                type="range"
                min={4}
                max={64}
                step={4}
                value={nScale}
                onChange={(e) => setNScale(Number(e.target.value))}
                className="lp-range"
              />
              <span className="font-mono text-sm font-bold lp-text tabular-nums">
                n = {nScale}
              </span>
            </label>
            <span className="text-xs text-zinc-400">
              Compare how operations scale across growth classes
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'O(1) Constant', ops: 1, color: 'bg-emerald-500', note: 'Always 1 step' },
              {
                name: 'O(log n) Logarithmic',
                ops: Math.max(1, Math.ceil(Math.log2(nScale))),
                color: 'bg-sky-500',
                note: 'Halves search range',
              },
              {
                name: 'O(n) Linear',
                ops: nScale,
                color: 'bg-amber-500',
                note: 'Scans every item',
              },
              {
                name: 'O(n²) Quadratic',
                ops: nScale * nScale,
                color: 'bg-rose-500',
                note: 'Nested loop pairs',
              },
            ].map((item) => {
              const pct = Math.min(100, Math.max(4, (item.ops / (nScale * nScale)) * 100));
              return (
                <div
                  key={item.name}
                  className="rounded-lg border border-white/10 bg-[#13131a] p-4"
                >
                  <div className="text-xs font-medium text-zinc-400">{item.name}</div>
                  <div className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
                    {item.ops.toLocaleString()} <span className="text-xs font-normal text-zinc-400">ops</span>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${item.color}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-2 text-xs text-zinc-500">{item.note}</div>
                </div>
              );
            })}
          </div>
        </div>
      ) : config.mode === 'space-complexity' ? (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-white/8 bg-[#121218] px-4 py-3">
            <label className="flex items-center gap-3 text-xs font-medium text-zinc-300">
              <span>Input Elements (n):</span>
              <input
                type="range"
                min={3}
                max={12}
                value={Math.min(12, Math.max(3, Math.round(nScale / 4)))}
                onChange={(e) => setNScale(Number(e.target.value) * 4)}
                className="lp-range"
              />
              <span className="font-mono text-sm font-bold lp-text tabular-nums">
                n = {Math.min(12, Math.max(3, Math.round(nScale / 4)))}
              </span>
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-[#13131a] p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-semibold text-white">In-Place O(1) Auxiliary</span>
                <span className="font-mono text-xs text-emerald-400">2 variables</span>
              </div>
              <div className="flex gap-2">
                {['total = 0', 'x = val'].map((slot) => (
                  <div
                    key={slot}
                    className="rounded border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 font-mono text-xs text-emerald-300"
                  >
                    {slot}
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-zinc-400">
                Memory stays constant even as input size n increases.
              </p>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#13131a] p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-semibold text-white">Helper Copy / Stack O(n)</span>
                <span className="font-mono text-xs lp-text">
                  {Math.min(12, Math.max(3, Math.round(nScale / 4)))} slots allocated
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {Array.from(
                  { length: Math.min(12, Math.max(3, Math.round(nScale / 4))) },
                  (_, idx) => (
                    <div
                      key={idx}
                      className="flex h-8 w-8 items-center justify-center rounded border font-mono text-xs lp-soft-box lp-text tabular-nums"
                    >
                      [{idx}]
                    </div>
                  ),
                )}
              </div>
              <p className="mt-3 text-xs text-zinc-400">
                Extra allocated slots grow linearly with input n.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Bar / Cell Stage */}
          <div className="flex min-h-[220px] items-end justify-center gap-2.5 overflow-x-auto rounded-lg border border-white/8 bg-[#09090d] px-4 py-6 sm:gap-3">
            {currentFrame.values.map((val, idx) => {
              const isFound = currentFrame.foundIndex === idx;
              const isActive = currentFrame.activeIndices.includes(idx);
              const isCompare = currentFrame.compareIndices?.includes(idx);
              const isSorted = currentFrame.sortedIndices?.includes(idx);
              const inBinaryWindow =
                currentFrame.low !== undefined &&
                currentFrame.high !== undefined &&
                idx >= currentFrame.low &&
                idx <= currentFrame.high;
              const dimmedOut =
                config.mode === 'binary-search' &&
                currentFrame.low !== undefined &&
                currentFrame.high !== undefined &&
                !inBinaryWindow &&
                !isFound;

              let barStyle = 'border-white/15 bg-zinc-800/80 text-zinc-100';
              let barInlineStyle: Record<string, string> | undefined;
              if (isFound) {
                barStyle =
                  'border-emerald-400 bg-emerald-500/25 text-emerald-200 shadow-[0_0_20px_rgba(16,185,129,0.35)]';
              } else if (isActive) {
                barStyle = 'text-white';
                barInlineStyle = {
                  borderColor: 'var(--lp, #ea580c)',
                  backgroundColor: 'var(--lp-bg, rgba(234, 88, 12, 0.25))',
                  boxShadow: '0 0 20px -2px var(--lp-glow, rgba(234, 88, 12, 0.45))',
                };
              } else if (isCompare) {
                barStyle = 'border-amber-400 bg-amber-500/20 text-amber-200';
              } else if (isSorted) {
                barStyle = 'lp-soft-box lp-text';
              }

              const isBarMode =
                config.mode === 'bubble-sort' ||
                config.mode === 'selection-sort' ||
                config.mode === 'insertion-sort';
              const barHeight = isBarMode
                ? Math.max(44, Math.round((val / maxVal) * 145))
                : 64;

              return (
                <div
                  key={idx}
                  className={`flex flex-col items-center gap-1.5 transition-opacity duration-200 ${
                    dimmedOut ? 'opacity-30' : 'opacity-100'
                  }`}
                >
                  {/* Pointers */}
                  <div className="flex h-5 items-center gap-1 font-mono text-[10px] font-semibold">
                    {currentFrame.low === idx && (
                      <span className="text-sky-400">L</span>
                    )}
                    {currentFrame.mid === idx && (
                      <span className="lp-text">M</span>
                    )}
                    {currentFrame.high === idx && (
                      <span className="text-amber-400">H</span>
                    )}
                    {isFound && <span className="text-emerald-400">FOUND</span>}
                  </div>

                  {/* Block / Bar */}
                  <div
                    style={{ height: `${barHeight}px`, ...barInlineStyle }}
                    className={`flex min-w-[46px] sm:min-w-[54px] flex-col items-center justify-center rounded-lg border px-2 font-mono text-sm font-bold transition-all duration-200 tabular-nums ${barStyle}`}
                  >
                    <span>
                      {currentFrame.labels ? currentFrame.labels[idx] : val}
                    </span>
                    {currentFrame.labels && (
                      <span className="mt-0.5 text-[10px] font-normal text-zinc-400">
                        {val}
                      </span>
                    )}
                  </div>

                  {/* Index */}
                  <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                    [{idx}]
                  </span>
                </div>
              );
            })}
          </div>

          {/* Step Annotation */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/8 bg-[#121218] px-4 py-2.5 text-xs">
            <div className="space-y-0.5">
              {(languageMode === 'en' || languageMode === 'both') && (
                <p className="font-medium text-zinc-200">{currentFrame.noteEn}</p>
              )}
              {(languageMode === 'ta' || languageMode === 'both') && (
                <p className="text-zinc-400">{currentFrame.noteTa}</p>
              )}
            </div>
            <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
              Step {safeStep + 1} / {frames.length}
            </span>
          </div>

          {/* Interactive Inputs & Speed */}
          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-zinc-400">
            {config.mode === 'string' ? (
              <label className="flex items-center gap-2">
                <span>Word:</span>
                <input
                  type="text"
                  maxLength={10}
                  value={customText}
                  onChange={(e) => {
                    setPlaying(false);
                    setStepIdx(0);
                    setCustomText(e.target.value.toUpperCase());
                  }}
                  className="w-28 rounded-md border border-white/10 bg-[#14141b] px-2.5 py-1 font-mono text-xs text-white lp-focus focus:outline-none"
                />
              </label>
            ) : (
              <label className="flex items-center gap-2">
                <span>Array:</span>
                <input
                  type="text"
                  value={customArrayInput}
                  onChange={(e) => {
                    setPlaying(false);
                    setStepIdx(0);
                    setCustomArrayInput(e.target.value);
                  }}
                  className="w-48 rounded-md border border-white/10 bg-[#14141b] px-2.5 py-1 font-mono text-xs text-white lp-focus focus:outline-none"
                />
              </label>
            )}

            {(config.mode === 'linear-search' || config.mode === 'binary-search') && (
              <label className="flex items-center gap-2">
                <span>Target:</span>
                <input
                  type="number"
                  value={customTarget}
                  onChange={(e) => {
                    setPlaying(false);
                    setStepIdx(0);
                    setCustomTarget(Number(e.target.value));
                  }}
                  className="w-20 rounded-md border border-white/10 bg-[#14141b] px-2.5 py-1 font-mono text-xs text-white lp-focus focus:outline-none"
                />
              </label>
            )}

            <label className="ml-auto flex items-center gap-2">
              <span>Speed:</span>
              <input
                type="range"
                min={200}
                max={1200}
                step={100}
                value={1400 - speedMs}
                onChange={(e) => setSpeedMs(1400 - Number(e.target.value))}
                className="lp-range"
              />
            </label>
          </div>
        </>
      )}
    </div>
  );
}
