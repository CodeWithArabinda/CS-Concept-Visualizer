import { useState } from 'react';
import { ArrowRight, ArrowLeft, Plus, Search } from 'lucide-react';
import { TopicMeta } from '../../data/topics';
import { VisualizerShell } from '../../components/VisualizerShell';
import { usePlayback } from '../../hooks/usePlayback';

const TCP_STEPS = [
  {
    from: 'Client',
    to: 'Server',
    packet: 'SYN (seq=100)',
    clientState: 'SYN_SENT',
    serverState: 'LISTEN',
    explanation: 'Client initiates 3-way handshake by sending SYN with initial sequence number 100.',
  },
  {
    from: 'Server',
    to: 'Client',
    packet: 'SYN-ACK (seq=300, ack=101)',
    clientState: 'SYN_SENT',
    serverState: 'SYN_RCVD',
    explanation: 'Server acknowledges Client SYN (ack=101) and sends its own SYN (seq=300).',
  },
  {
    from: 'Client',
    to: 'Server',
    packet: 'ACK (ack=301)',
    clientState: 'ESTABLISHED',
    serverState: 'ESTABLISHED',
    explanation: 'Client sends ACK (301). Connection is now ESTABLISHED for full-duplex data!',
  },
  {
    from: 'Client',
    to: 'Server',
    packet: 'DATA ("GET / HTTP/1.1")',
    clientState: 'ESTABLISHED',
    serverState: 'ESTABLISHED',
    explanation: 'Client transmits application payload over the established TCP stream.',
  },
  {
    from: 'Client',
    to: 'Server',
    packet: 'FIN (seq=120)',
    clientState: 'FIN_WAIT_1',
    serverState: 'CLOSE_WAIT',
    explanation: 'Client initiates 4-way teardown by sending FIN.',
  },
  {
    from: 'Server',
    to: 'Client',
    packet: 'ACK (ack=121)',
    clientState: 'FIN_WAIT_2',
    serverState: 'CLOSE_WAIT',
    explanation: 'Server acknowledges Client FIN.',
  },
  {
    from: 'Server',
    to: 'Client',
    packet: 'FIN (seq=350)',
    clientState: 'TIME_WAIT',
    serverState: 'LAST_ACK',
    explanation: 'Server finishes sending data and sends its own FIN.',
  },
  {
    from: 'Client',
    to: 'Server',
    packet: 'ACK (ack=351)',
    clientState: 'CLOSED',
    serverState: 'CLOSED',
    explanation: 'Client sends final ACK. Both sides transition to CLOSED.',
  },
];

export default function NetworksVisualizer({ topic }: { topic: TopicMeta }) {
  const tcpPlayback = usePlayback(TCP_STEPS.length, 900);

  // Sliding Window state
  const TOTAL_FRAMES = 10;
  const WINDOW_SIZE = 4;
  const [base, setBase] = useState(0);
  const [nextSeq, setNextSeq] = useState(2);
  const [swMsg, setSwMsg] = useState(
    `Window Size = ${WINDOW_SIZE}. Frames [0..${WINDOW_SIZE - 1}] can be in flight.`
  );

  // LRU Cache state
  const CAPACITY = 4;
  const [cache, setCache] = useState<{ key: string; val: string }[]>([
    { key: 'A', val: '10' },
    { key: 'B', val: '20' },
    { key: 'C', val: '30' },
  ]);
  const [lruKey, setLruKey] = useState('D');
  const [lruVal, setLruVal] = useState('40');
  const [lruMsg, setLruMsg] = useState(
    `LRU Cache (Capacity = ${CAPACITY}). Most Recently Used is on the left.`
  );

  if (topic.id === 'tcp-handshake') {
    const curr = TCP_STEPS[tcpPlayback.stepIndex];
    return (
      <VisualizerShell
        topic={topic}
        explanation={curr.explanation}
        stats={[
          { label: 'Client', value: curr.clientState },
          { label: 'Server', value: curr.serverState },
        ]}
        playback={{
          stepIndex: tcpPlayback.stepIndex,
          totalSteps: TCP_STEPS.length,
          isPlaying: tcpPlayback.isPlaying,
          speedMs: tcpPlayback.speedMs,
          onTogglePlay: tcpPlayback.togglePlay,
          onStepBack: tcpPlayback.stepBackward,
          onStepForward: tcpPlayback.stepForward,
          onReset: tcpPlayback.reset,
          onSpeedChange: tcpPlayback.setSpeedMs,
          isAtStart: tcpPlayback.isAtStart,
          isAtEnd: tcpPlayback.isAtEnd,
        }}
      >
        <div className="max-w-2xl mx-auto py-4 space-y-3">
          <div className="flex justify-between font-mono text-sm font-bold px-4">
            <span className="px-4 py-2 rounded-xl bg-blue-600 text-white">
              Client ({curr.clientState})
            </span>
            <span className="px-4 py-2 rounded-xl bg-emerald-600 text-white">
              Server ({curr.serverState})
            </span>
          </div>
          <div className="space-y-2 pt-2">
            {TCP_STEPS.slice(0, tcpPlayback.stepIndex + 1).map((s, idx) => {
              const isLeftToRight = s.from === 'Client';
              const isCurrent = idx === tcpPlayback.stepIndex;
              return (
                <div
                  key={idx}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-xl border font-mono text-xs transition-all ${
                    isCurrent
                      ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-400 font-bold'
                      : 'bg-slate-50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 text-slate-500'
                  }`}
                >
                  <span>{isLeftToRight ? 'Client' : ''}</span>
                  <div className="flex items-center gap-2 text-slate-900 dark:text-white">
                    {!isLeftToRight && <ArrowLeft className="w-4 h-4 text-emerald-500" />}
                    <span>{s.packet}</span>
                    {isLeftToRight && <ArrowRight className="w-4 h-4 text-blue-500" />}
                  </div>
                  <span>{!isLeftToRight ? 'Server' : ''}</span>
                </div>
              );
            })}
          </div>
        </div>
      </VisualizerShell>
    );
  }

  if (topic.id === 'sliding-window') {
    const sendFrame = () => {
      if (nextSeq >= TOTAL_FRAMES) {
        setSwMsg('All frames sent!');
        return;
      }
      if (nextSeq >= base + WINDOW_SIZE) {
        setSwMsg('Window full! Wait for ACK before sending more frames.');
        return;
      }
      setSwMsg(`Sent Frame #${nextSeq}.`);
      setNextSeq((n) => n + 1);
    };

    const ackFrame = () => {
      if (base >= nextSeq) {
        setSwMsg('No unacknowledged frames in flight.');
        return;
      }
      setSwMsg(`Received ACK for Frame #${base}. Window slides right!`);
      setBase((b) => b + 1);
    };

    return (
      <VisualizerShell
        topic={topic}
        explanation={swMsg}
        stats={[
          { label: 'Window', value: `[${base}..${Math.min(base + WINDOW_SIZE - 1, TOTAL_FRAMES - 1)}]` },
          { label: 'In Flight', value: nextSeq - base },
        ]}
        controls={
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={sendFrame}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
            >
              Send Next Frame
            </button>
            <button
              onClick={ackFrame}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
            >
              Receive ACK ({base})
            </button>
            <button
              onClick={() => {
                setBase(0);
                setNextSeq(0);
                setSwMsg('Reset window to frame 0.');
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 cursor-pointer"
            >
              Reset
            </button>
          </div>
        }
        legend={[
          { label: 'ACKed', colorClass: 'bg-emerald-500' },
          { label: 'In Flight (UnACKed)', colorClass: 'bg-amber-400' },
          { label: 'Available in Window', colorClass: 'bg-blue-500' },
        ]}
      >
        <div className="flex flex-wrap justify-center gap-2.5 py-8">
          {Array.from({ length: TOTAL_FRAMES }, (_, i) => {
            const acked = i < base;
            const inFlight = i >= base && i < nextSeq;
            const inWindow = i >= base && i < base + WINDOW_SIZE;
            return (
              <div
                key={i}
                className={`w-14 h-16 rounded-xl border-2 font-mono font-bold flex flex-col items-center justify-center transition-all ${
                  acked
                    ? 'bg-emerald-500 border-emerald-600 text-white'
                    : inFlight
                    ? 'bg-amber-400 border-amber-500 text-slate-950'
                    : inWindow
                    ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-500 text-blue-700 dark:text-blue-300'
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'
                }`}
              >
                <span className="text-sm">F{i}</span>
                <span className="text-[10px]">
                  {acked ? 'ACK' : inFlight ? 'SENT' : inWindow ? 'WIN' : 'WAIT'}
                </span>
              </div>
            );
          })}
        </div>
      </VisualizerShell>
    );
  }

  // LRU Cache
  const handlePut = () => {
    const k = lruKey.trim().toUpperCase();
    if (!k) return;
    const existing = cache.filter((c) => c.key !== k);
    let evicted: string | null = null;
    if (existing.length >= CAPACITY) {
      evicted = existing.pop()!.key;
    }
    setCache([{ key: k, val: lruVal }, ...existing]);
    setLruMsg(
      evicted
        ? `Put(${k}, ${lruVal}): Cache full! Evicted LRU key '${evicted}'.`
        : `Put(${k}, ${lruVal}): Moved '${k}' to MRU head.`
    );
  };

  const handleGet = () => {
    const k = lruKey.trim().toUpperCase();
    const found = cache.find((c) => c.key === k);
    if (!found) {
      setLruMsg(`Get(${k}): Cache MISS (-1).`);
      return;
    }
    setCache([found, ...cache.filter((c) => c.key !== k)]);
    setLruMsg(`Get(${k}): Cache HIT (${found.val})! Promoted '${k}' to MRU head.`);
  };

  return (
    <VisualizerShell
      topic={topic}
      explanation={lruMsg}
      stats={[
        { label: 'Size', value: `${cache.length} / ${CAPACITY}` },
        { label: 'MRU', value: cache[0]?.key ?? '—' },
        { label: 'LRU', value: cache[cache.length - 1]?.key ?? '—' },
      ]}
      controls={
        <div className="flex flex-wrap items-center gap-2.5">
          <input
            type="text"
            maxLength={3}
            value={lruKey}
            onChange={(e) => setLruKey(e.target.value)}
            placeholder="Key"
            className="w-20 px-3 py-1.5 rounded-xl text-xs font-mono bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          />
          <input
            type="text"
            maxLength={5}
            value={lruVal}
            onChange={(e) => setLruVal(e.target.value)}
            placeholder="Val"
            className="w-20 px-3 py-1.5 rounded-xl text-xs font-mono bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          />
          <button
            onClick={handlePut}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-semibold bg-blue-600 text-white cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Put
          </button>
          <button
            onClick={handleGet}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-semibold bg-amber-500 text-white cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" /> Get
          </button>
        </div>
      }
    >
      <div className="flex flex-wrap items-center justify-center gap-3 py-10">
        {cache.map((item, idx) => (
          <div key={item.key} className="flex items-center gap-3">
            <div
              className={`px-5 py-4 rounded-2xl border-2 font-mono text-center ${
                idx === 0
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
                  : idx === cache.length - 1
                  ? 'border-rose-400 bg-rose-50 dark:bg-rose-950/30'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
              }`}
            >
              <div className="text-xs text-slate-400">
                {idx === 0 ? 'MRU' : idx === cache.length - 1 ? 'LRU' : `#${idx + 1}`}
              </div>
              <div className="text-base font-extrabold text-slate-900 dark:text-white">
                {item.key}: {item.val}
              </div>
            </div>
            {idx < cache.length - 1 && <span className="text-slate-400 font-mono">⇄</span>}
          </div>
        ))}
      </div>
    </VisualizerShell>
  );
}
