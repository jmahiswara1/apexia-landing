import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';
import {
  Check,
  Dices,
  Download,
  LoaderCircle,
  Minus,
  Plus,
  RotateCcw,
  Trophy,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { useI18n } from '../i18n';

const SPRING_SWAP = { type: 'spring', duration: 0.3, bounce: 0 } as const;
const SPRING_INDICATOR = { type: 'spring', duration: 0.4, bounce: 0 } as const;
const EASE_OUT = [0.2, 0, 0, 1] as const;
const PRESS_TAP = { scale: 0.96 } as const;

/* -------------------------------------------------------------------------- */
/* 1. Player & Organizer Modes Demo                                           */
/* -------------------------------------------------------------------------- */
export function ModesDemo() {
  const { t, locale } = useI18n();
  const [mode, setMode] = useState<'player' | 'organizer'>('organizer');
  const [tables, setTables] = useState([
    { id: 1, sportId: 'Meja 1 · Biliar', sportEn: 'Table 1 · Billiard', match: 'Gadang vs Raka', score: '4 - 2', active: true },
    { id: 2, sportId: 'Lap. 2 · Badminton', sportEn: 'Court 2 · Badminton', match: 'Dimas vs Bima', score: '18 - 15', active: true },
    { id: 3, sportId: 'Meja 3 · Pingpong', sportEn: 'Table 3 · Ping-Pong', match: 'Arif vs Nanda', score: '0 - 0', active: false },
    { id: 4, sportId: 'Lap. 4 · Badminton', sportEn: 'Court 4 · Badminton', match: 'Bagas vs Yoga', score: '11 - 9', active: true },
  ]);

  const toggleTable = (id: number) => {
    setTables((prev) =>
      prev.map((tbl) => (tbl.id === id ? { ...tbl, active: !tbl.active } : tbl))
    );
  };

  return (
    <div className="demo-body">
      <div className="demo-segment" role="tablist" aria-label="App mode">
        {(['player', 'organizer'] as const).map((item) => {
          const active = mode === item;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              className={`demo-segment-btn ${active ? 'active' : ''}`}
              onClick={() => setMode(item)}
            >
              {active && (
                <motion.span
                  layoutId="demo-mode-pill"
                  className="demo-segment-pill"
                  transition={SPRING_INDICATOR}
                />
              )}
              <span className="demo-segment-label">
                {item === 'player' ? t('demo.modePlayer') : t('demo.modeOrganizer')}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {mode === 'player' ? (
          <motion.div
            key="player"
            className="demo-quick-panel"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE_OUT } }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.15, ease: EASE_OUT } }}
          >
            <div className="demo-quick-head">
              <div>
                <strong>{t('demo.quickMatch')}</strong>
                <p>{t('demo.playersReady')}</p>
              </div>
              <span className="demo-tag">
                {locale === 'id' ? 'Biliar · Badminton' : 'Billiard · Badminton'}
              </span>
            </div>
            <div className="demo-player-chips">
              {['Gadang', 'Raka', 'Dimas', 'Bima'].map((name) => (
                <span key={name} className="demo-player-chip">
                  {name}
                </span>
              ))}
            </div>
            <p className="demo-caption">{t('demo.playerHint')}</p>
          </motion.div>
        ) : (
          <motion.div
            key="organizer"
            className="demo-tables-wrap"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE_OUT } }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.15, ease: EASE_OUT } }}
          >
            <div className="demo-table-grid">
              {tables.map((tbl) => (
                <motion.button
                  key={tbl.id}
                  type="button"
                  whileTap={PRESS_TAP}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  onClick={() => toggleTable(tbl.id)}
                  className={`demo-table-cell ${tbl.active ? 'is-busy' : 'is-open'}`}
                >
                  <div className="demo-table-top">
                    <span className="demo-table-num">
                      {locale === 'id' ? tbl.sportId : tbl.sportEn}
                    </span>
                    <span className="demo-table-state">
                      {tbl.active ? t('demo.playing') : t('demo.ready')}
                    </span>
                  </div>
                  <strong className="demo-table-match">{tbl.match}</strong>
                  <span className="demo-table-score">{tbl.active ? tbl.score : 'Queue #1'}</span>
                </motion.button>
              ))}
            </div>
            <p className="demo-caption">{t('demo.organizerHint')}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. 6 Tournament Formats Explorer                                           */
/* -------------------------------------------------------------------------- */
const FORMATS = [
  {
    id: 'single',
    label: 'Single Match',
    players: '2',
    structureId: '1 laga langsung',
    structureEn: '1 direct match',
    columns: [[['Gadang 5', 'Raka 3']]],
  },
  {
    id: 'knockout',
    label: 'Knockout',
    players: '4 - 64',
    structureId: 'Sistem gugur',
    structureEn: 'Single elimination',
    columns: [
      [
        ['Gadang 5', 'Arif 2'],
        ['Raka 5', 'Dimas 4'],
      ],
      [['Gadang 5', 'Raka 3']],
    ],
  },
  {
    id: 'double',
    label: 'Double Elim',
    players: '4 - 32',
    structureId: 'WB + LB + Reset',
    structureEn: 'WB + LB + Reset',
    columns: [
      [
        ['WB · Gadang', 'WB · Raka'],
        ['LB · Dimas', 'LB · Bima'],
      ],
      [['Final · Reset']],
    ],
  },
  {
    id: 'league',
    label: 'Liga',
    players: '3 - 16',
    structureId: 'Hingga 10 putaran',
    structureEn: 'Up to 10 cycles',
    columns: [
      [
        ['1. Gadang · 9 pts', '2. Raka · 6 pts'],
        ['3. Dimas · 3 pts', '4. Bima · 0 pts'],
      ],
    ],
  },
  {
    id: 'groups',
    label: 'Grup + KO',
    players: '8 - 64',
    structureId: 'Fase grup ke gugur',
    structureEn: 'Group stage to KO',
    columns: [
      [['Grup A · Top 2', 'Grup B · Top 2']],
      [['Semi → Final']],
    ],
  },
  {
    id: 'swiss',
    label: 'Swiss',
    players: '6 - 64',
    structureId: 'Pairing poin setara',
    structureEn: 'Equal-point pairing',
    columns: [
      [['R1 · 1-0 vs 1-0', 'R1 · 0-1 vs 0-1']],
      [['R2 · Auto-pair']],
    ],
  },
] as const;

export function FormatsDemo() {
  const { t, locale } = useI18n();
  const [selectedId, setSelectedId] = useState<(typeof FORMATS)[number]['id']>('knockout');
  const current = FORMATS.find((f) => f.id === selectedId) ?? FORMATS[1];

  return (
    <div className="demo-body">
      <div className="demo-format-pills" role="tablist" aria-label="Tournament formats">
        {FORMATS.map((fmt) => {
          const active = fmt.id === selectedId;
          return (
            <button
              key={fmt.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`demo-format-btn ${active ? 'active' : ''}`}
              onClick={() => setSelectedId(fmt.id)}
            >
              {active && (
                <motion.span
                  layoutId="demo-format-pill"
                  className="demo-format-pill-bg"
                  transition={SPRING_INDICATOR}
                />
              )}
              <span className="demo-format-label">{fmt.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current.id}
          className="demo-bracket-stage"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE_OUT } }}
          exit={{ opacity: 0, y: -8, transition: { duration: 0.15, ease: EASE_OUT } }}
        >
          <div className="demo-bracket-cols">
            {current.columns.map((col, colIdx) => (
              <div key={colIdx} className="demo-bracket-col">
                {col.map((pair, pairIdx) => (
                  <div key={pairIdx} className="demo-bracket-node">
                    <span>{pair[0]}</span>
                    <span className="demo-bracket-divider" aria-hidden="true" />
                    <span>{pair[1]}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <dl className="demo-format-meta">
            <div>
              <dt>{t('demo.formatPlayers')}</dt>
              <dd>{current.players}</dd>
            </div>
            <div>
              <dt>{t('demo.formatRounds')}</dt>
              <dd>{locale === 'id' ? current.structureId : current.structureEn}</dd>
            </div>
          </dl>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Live Playable Match Scoreboard                                          */
/* -------------------------------------------------------------------------- */
export function ScoreboardDemo() {
  const { t } = useI18n();
  const [raceTo, setRaceTo] = useState<5 | 11 | 21>(5);
  const [scores, setScores] = useState<[number, number]>([3, 2]);

  const winner =
    scores[0] >= raceTo ? 'Gadang' : scores[1] >= raceTo ? 'Raka' : null;

  const adjust = (idx: 0 | 1, delta: number) => {
    setScores((prev) => {
      const next: [number, number] = [...prev];
      const clamped = Math.max(0, Math.min(raceTo, prev[idx] + delta));
      if (winner && delta > 0) return prev;
      next[idx] = clamped;
      return next;
    });
  };

  const changeRace = (target: 5 | 11 | 21) => {
    setRaceTo(target);
    setScores(([a, b]) => [Math.min(a, target), Math.min(b, target)]);
  };

  return (
    <div className="demo-body">
      <div className="demo-score-topbar">
        <div className="demo-race-group" role="group" aria-label={t('demo.raceTo')}>
          <span className="demo-race-label">{t('demo.raceTo')}</span>
          {([5, 11, 21] as const).map((n) => (
            <button
              key={n}
              type="button"
              className={`demo-race-btn ${raceTo === n ? 'active' : ''}`}
              onClick={() => changeRace(n)}
            >
              {n}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="demo-reset-link"
          onClick={() => setScores([0, 0])}
        >
          <RotateCcw size={13} strokeWidth={2} aria-hidden="true" />
          <span>{t('demo.resetScore')}</span>
        </button>
      </div>

      <div className="demo-scoreboard">
        {(['Gadang', 'Raka'] as const).map((name, idx) => {
          const i = idx as 0 | 1;
          const isWinner = winner === name;
          const minusDisabled = scores[i] <= 0;
          const plusDisabled = Boolean(winner);
          return (
            <div key={name} className={`demo-score-col ${isWinner ? 'is-winner' : ''}`}>
              <span className="demo-score-name">{name}</span>
              <div className="demo-score-num-wrap">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={scores[i]}
                    className="demo-score-num"
                    initial={{ y: -8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1, transition: { duration: 0.2, ease: EASE_OUT } }}
                    exit={{ y: 8, opacity: 0, transition: { duration: 0.12, ease: EASE_OUT } }}
                  >
                    {scores[i]}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="demo-score-controls">
                <motion.button
                  type="button"
                  whileTap={minusDisabled ? undefined : PRESS_TAP}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  className="demo-step-btn"
                  onClick={() => adjust(i, -1)}
                  disabled={minusDisabled}
                  aria-label={`Decrease ${name} score`}
                >
                  <Minus size={14} strokeWidth={2.2} />
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={plusDisabled ? undefined : PRESS_TAP}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  className="demo-step-btn demo-step-btn--plus"
                  onClick={() => adjust(i, 1)}
                  disabled={plusDisabled}
                  aria-label={`Increase ${name} score`}
                >
                  <Plus size={14} strokeWidth={2.2} />
                </motion.button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="demo-score-footer" aria-live="polite">
        {winner ? (
          <motion.div
            className="demo-winner-pill"
            initial={{ opacity: 0, scale: 0.96, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={SPRING_SWAP}
          >
            <Trophy size={14} strokeWidth={2} aria-hidden="true" />
            <span>
              {t('demo.winner')}: {winner}
            </span>
          </motion.div>
        ) : (
          <p className="demo-caption">{t('demo.tapPlusHint')}</p>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Precision SVG Spin Wheel with Real Pin-Flapper Physics                  */
/* -------------------------------------------------------------------------- */
const ALL_WHEEL_PLAYERS = ['Gadang', 'Raka', 'Dimas', 'Bima', 'Arif', 'Nanda'] as const;

const SLICE_PALETTE = [
  { fill: '#082449', text: '#ffffff' },
  { fill: '#eaf2ff', text: '#082449' },
  { fill: '#0759d9', text: '#ffffff' },
  { fill: '#dcebff', text: '#082449' },
  { fill: '#083b84', text: '#ffffff' },
  { fill: '#f3f7fe', text: '#082449' },
] as const;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function buildWedgePath(cx: number, cy: number, r: number, startDeg: number, endDeg: number) {
  const start = polarToCartesian(cx, cy, r, startDeg);
  const end = polarToCartesian(cx, cy, r, endDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
}

export function WheelDemo() {
  const { t } = useI18n();
  const reduceMotion = useReducedMotion();

  const [activePlayers, setActivePlayers] = useState<string[]>([...ALL_WHEEL_PLAYERS]);
  const [spinning, setSpinning] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);

  const wheelAngle = useMotionValue(0);
  const sliceCountRef = useRef(activePlayers.length);
  sliceCountRef.current = activePlayers.length;
  const spinAnimRef = useRef<ReturnType<typeof animate> | null>(null);

  // Real-time flapper deflection derived directly from pin crossings at 12 o'clock
  const flapperAngle = useTransform(wheelAngle, (deg) => {
    const count = sliceCountRef.current;
    if (count <= 0) return 0;
    const slice = 360 / count;
    const mod = ((deg % slice) + slice) % slice;
    const distFromPin = Math.min(mod, slice - mod);
    const contactWindow = Math.min(11, slice * 0.24);
    if (distFromPin >= contactWindow) return 0;
    const tNorm = 1 - distFromPin / contactWindow;
    // Asymmetric kick to the left as a clockwise pin pushes the flapper
    return -(tNorm * tNorm) * 24;
  });

  useEffect(() => {
    return () => {
      spinAnimRef.current?.stop();
    };
  }, []);

  const togglePlayer = (name: string) => {
    if (spinning) return;
    setActivePlayers((prev) => {
      if (prev.includes(name)) {
        if (prev.length <= 2) return prev;
        if (picked === name) setPicked(null);
        return prev.filter((p) => p !== name);
      }
      return ALL_WHEEL_PLAYERS.filter((p) => prev.includes(p) || p === name);
    });
  };

  const handleSpin = () => {
    if (spinning || activePlayers.length < 2) return;
    setSpinning(true);

    const count = activePlayers.length;
    const slice = 360 / count;
    const chosenIdx = Math.floor(Math.random() * count);
    const winnerName = activePlayers[chosenIdx];

    // Small organic off-center landing inside the winning wedge (never on a pin)
    const jitter = (Math.random() - 0.5) * (slice * 0.42);
    const targetMod = (360 - (chosenIdx * slice + slice / 2 + jitter) + 360) % 360;
    const current = wheelAngle.get();
    const currentMod = ((current % 360) + 360) % 360;
    const delta = (targetMod - currentMod + 360) % 360;

    if (reduceMotion) {
      wheelAngle.set(current + delta);
      setPicked(winnerName);
      setSpinning(false);
      return;
    }

    const extraTurns = (4 + Math.floor(Math.random() * 2)) * 360;
    const targetAngle = current + extraTurns + delta;

    spinAnimRef.current?.stop();
    spinAnimRef.current = animate(wheelAngle, targetAngle, {
      duration: 3.1,
      ease: [0.12, 0.86, 0.18, 1],
      onComplete: () => {
        setPicked(winnerName);
        setSpinning(false);
      },
    });
  };

  const count = activePlayers.length;
  const sliceDeg = 360 / count;

  const iconHidden = reduceMotion
    ? { opacity: 0 }
    : { opacity: 0, scale: 0.25, filter: 'blur(4px)' };
  const iconShown = reduceMotion
    ? { opacity: 1 }
    : { opacity: 1, scale: 1, filter: 'blur(0px)' };

  const textEnter = reduceMotion
    ? { opacity: 0 }
    : { opacity: 0, y: 4, filter: 'blur(4px)' };
  const textShown = reduceMotion
    ? { opacity: 1 }
    : { opacity: 1, y: 0, filter: 'blur(0px)' };
  const textExit = reduceMotion
    ? { opacity: 0 }
    : { opacity: 0, y: -4, filter: 'blur(4px)' };

  return (
    <div className="demo-body demo-wheel-layout">
      <div className="demo-wheel-stage" data-t-generate-skip>
        {/* Sculpted 12-o'clock Flapper Pointer */}
        <motion.div
          className="demo-wheel-flapper"
          style={{ rotate: reduceMotion ? 0 : flapperAngle }}
          aria-hidden="true"
        >
          <span className="demo-wheel-flapper-pin" />
          <span className="demo-wheel-flapper-tip" />
        </motion.div>

        {/* Precision Outer Bezel + Rotating SVG Wheel */}
        <div className="demo-wheel-bezel">
          <motion.svg
            viewBox="0 0 220 220"
            className="demo-wheel-svg"
            style={{ rotate: wheelAngle }}
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="wheelSheen" cx="35%" cy="25%" r="75%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
                <stop offset="55%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="100%" stopColor="#082449" stopOpacity="0.14" />
              </radialGradient>
            </defs>

            {activePlayers.map((name, idx) => {
              const startDeg = idx * sliceDeg;
              const endDeg = startDeg + sliceDeg;
              const midDeg = startDeg + sliceDeg / 2;
              const palette = SLICE_PALETTE[idx % SLICE_PALETTE.length];
              const isWinnerSlice = !spinning && picked === name;
              const pin = polarToCartesian(110, 110, 99, startDeg);

              return (
                <g key={name}>
                  <path
                    d={buildWedgePath(110, 110, 104, startDeg, endDeg)}
                    fill={palette.fill}
                    stroke={isWinnerSlice ? '#ffffff' : 'rgba(255,255,255,0.45)'}
                    strokeWidth={isWinnerSlice ? 2 : 1}
                  />
                  {/* Radial label oriented outward from hub — always crisp & upright along its wedge */}
                  <text
                    x="62"
                    y="0"
                    fill={palette.text}
                    fontSize="11.5"
                    fontWeight="700"
                    letterSpacing="-0.01em"
                    textAnchor="middle"
                    dominantBaseline="central"
                    transform={`translate(110 110) rotate(${midDeg - 90})`}
                  >
                    {name}
                  </text>
                  {/* Perimeter pin at each slice boundary */}
                  <circle
                    cx={pin.x}
                    cy={pin.y}
                    r="2.4"
                    fill="#ffffff"
                    stroke="rgba(8,36,73,0.35)"
                    strokeWidth="0.9"
                  />
                </g>
              );
            })}

            {/* Subtle glass sheen & inner rim ring */}
            <circle cx="110" cy="110" r="104" fill="url(#wheelSheen)" pointerEvents="none" />
            <circle
              cx="110"
              cy="110"
              r="103.5"
              fill="none"
              stroke="rgba(8,36,73,0.12)"
              strokeWidth="1"
            />
          </motion.svg>

          {/* Tactile Center Hub (also clickable to spin) */}
          <motion.button
            type="button"
            className="demo-wheel-hub-btn"
            onClick={handleSpin}
            disabled={spinning}
            whileTap={spinning ? undefined : PRESS_TAP}
            transition={{ duration: 0.15, ease: EASE_OUT }}
            aria-label={t('demo.spinWheel')}
          >
            <span className="demo-wheel-hub-dot" aria-hidden="true" />
          </motion.button>
        </div>
      </div>

      {/* Right Draw Control Panel */}
      <div className="demo-wheel-panel">
        <div className="demo-wheel-result-box" aria-live="polite">
          <span className="demo-result-kicker">
            {picked && !spinning ? t('demo.firstBreak') : t('demo.wheelPlayers')}
          </span>
          <div className="demo-result-slot">
            <AnimatePresence mode="popLayout" initial={false}>
              {picked && !spinning ? (
                <motion.strong
                  key={`winner-${picked}`}
                  className="demo-result-name"
                  initial={textEnter}
                  animate={{ ...textShown, transition: { duration: 0.28, ease: EASE_OUT } }}
                  exit={{ ...textExit, transition: { duration: 0.15, ease: EASE_OUT } }}
                >
                  {picked}
                </motion.strong>
              ) : (
                <motion.p
                  key={spinning ? 'spinning' : 'idle'}
                  className="demo-result-placeholder"
                  initial={textEnter}
                  animate={{ ...textShown, transition: { duration: 0.22, ease: EASE_OUT } }}
                  exit={{ ...textExit, transition: { duration: 0.15, ease: EASE_OUT } }}
                >
                  {spinning ? t('demo.spinning') : t('demo.spinHint')}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Participant Toggle Chips (static cue + live wheel customization) */}
        <div className="demo-wheel-roster">
          {ALL_WHEEL_PLAYERS.map((name) => {
            const isIncluded = activePlayers.includes(name);
            const isWinner = !spinning && picked === name;
            const lockedOff = isIncluded && activePlayers.length <= 2;
            return (
              <motion.button
                key={name}
                type="button"
                whileTap={spinning || lockedOff ? undefined : PRESS_TAP}
                transition={{ duration: 0.15, ease: EASE_OUT }}
                disabled={spinning}
                onClick={() => togglePlayer(name)}
                aria-pressed={isIncluded}
                className={`demo-roster-chip ${isIncluded ? 'is-in' : 'is-out'} ${isWinner ? 'is-picked' : ''}`}
              >
                {isWinner && <Check size={12} strokeWidth={2.4} aria-hidden="true" />}
                <span>{name}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="demo-wheel-actions">
          <motion.button
            type="button"
            whileTap={spinning ? undefined : PRESS_TAP}
            transition={{ duration: 0.15, ease: EASE_OUT }}
            className="btn btn-primary demo-spin-btn"
            onClick={handleSpin}
            disabled={spinning}
          >
            <span className="demo-btn-icon-slot" aria-hidden="true">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span
                  key={spinning ? 'spin-icon' : 'idle-icon'}
                  className="demo-btn-icon-inner"
                  initial={iconHidden}
                  animate={iconShown}
                  exit={iconHidden}
                  transition={SPRING_SWAP}
                >
                  {spinning ? (
                    <LoaderCircle size={15} strokeWidth={2} className="demo-spin-glyph" />
                  ) : (
                    <Dices size={15} strokeWidth={2} />
                  )}
                </motion.span>
              </AnimatePresence>
            </span>
            <span>{spinning ? t('demo.spinning') : t('demo.spinWheel')}</span>
          </motion.button>
          <p className="demo-caption">{t('demo.wheelToggleHint')}</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Champion Celebration & Auto Standings                                   */
/* -------------------------------------------------------------------------- */
export function ChampionDemo() {
  const { t } = useI18n();
  const [crowned, setCrowned] = useState(false);

  const rows = crowned
    ? [
        { name: 'Gadang', wl: '4-0', diff: '+11', top: true },
        { name: 'Raka', wl: '3-1', diff: '+5', top: false },
        { name: 'Dimas', wl: '2-2', diff: '-3', top: false },
        { name: 'Bima', wl: '1-3', diff: '-13', top: false },
      ]
    : [
        { name: 'Gadang', wl: '3-0', diff: '+7', top: true },
        { name: 'Raka', wl: '3-0', diff: '+6', top: false },
        { name: 'Dimas', wl: '1-2', diff: '-4', top: false },
        { name: 'Bima', wl: '0-3', diff: '-9', top: false },
      ];

  return (
    <div className="demo-body">
      <div className="demo-champ-top">
        <AnimatePresence mode="wait" initial={false}>
          {crowned ? (
            <motion.div
              key="crowned"
              className="demo-champ-banner"
              initial={{ opacity: 0, scale: 0.96, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.25, ease: EASE_OUT } }}
              exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.15, ease: EASE_OUT } }}
            >
              <motion.img
                src="/assets/trophy-blue.png"
                alt=""
                className="demo-champ-trophy"
                initial={{ y: 8, scale: 0.92 }}
                animate={{ y: 0, scale: 1 }}
                transition={SPRING_SWAP}
              />
              <div>
                <span className="demo-champ-kicker">{t('demo.championLabel')}</span>
                <strong className="demo-champ-name">Gadang · 21 - 16</strong>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="pending"
              className="demo-champ-pending"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.2, ease: EASE_OUT } }}
              exit={{ opacity: 0, transition: { duration: 0.15, ease: EASE_OUT } }}
            >
              <span>Final · Badminton</span>
              <strong>Gadang vs Raka</strong>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          whileTap={PRESS_TAP}
          transition={{ duration: 0.15, ease: EASE_OUT }}
          className={`btn ${crowned ? 'btn-secondary' : 'btn-primary'} demo-champ-btn`}
          onClick={() => setCrowned((v) => !v)}
        >
          {crowned ? t('demo.resetFinal') : t('demo.crownChampion')}
        </motion.button>
      </div>

      <div className="demo-standings">
        <div className="demo-standings-head">
          <span>{t('demo.standingsColPlayer')}</span>
          <span>{t('demo.standingsColWl')}</span>
          <span>{t('demo.standingsColDiff')}</span>
        </div>
        {rows.map((row, idx) => (
          <motion.div
            key={row.name}
            layout
            transition={SPRING_SWAP}
            className={`demo-standings-row ${row.top && crowned ? 'is-champ' : ''}`}
          >
            <span className="demo-standings-player">
              <em>{idx + 1}</em>
              {row.name}
            </span>
            <span className="demo-tabular">{row.wl}</span>
            <span className={`demo-tabular ${row.diff.startsWith('+') ? 'is-pos' : ''}`}>
              {row.diff}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Offline, Local JSON Backup & Bilingual                                  */
/* -------------------------------------------------------------------------- */
export function OfflineDemo() {
  const { t, locale, setLocale } = useI18n();
  const reduceMotion = useReducedMotion();
  const [offline, setOffline] = useState(true);
  const [exported, setExported] = useState(false);

  const iconHidden = reduceMotion
    ? { opacity: 0 }
    : { opacity: 0, scale: 0.25, filter: 'blur(4px)' };
  const iconShown = reduceMotion
    ? { opacity: 1 }
    : { opacity: 1, scale: 1, filter: 'blur(0px)' };

  return (
    <div className="demo-body">
      <div className="demo-offline-row">
        <button
          type="button"
          role="switch"
          aria-checked={offline}
          className={`demo-switch-row ${offline ? 'is-on' : ''}`}
          onClick={() => setOffline((v) => !v)}
        >
          <span className="demo-switch-info">
            <span className="demo-btn-icon-slot" aria-hidden="true">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span
                  key={offline ? 'off' : 'on'}
                  className="demo-btn-icon-inner"
                  initial={iconHidden}
                  animate={iconShown}
                  exit={iconHidden}
                  transition={SPRING_SWAP}
                >
                  {offline ? <WifiOff size={15} strokeWidth={2} /> : <Wifi size={15} strokeWidth={2} />}
                </motion.span>
              </AnimatePresence>
            </span>
            <span>
              <strong>{t('demo.offlineToggle')}</strong>
              <small>{offline ? t('demo.offlineActive') : t('demo.onlineActive')}</small>
            </span>
          </span>
          <span className="demo-switch-track" aria-hidden="true">
            <motion.span className="demo-switch-thumb" layout transition={SPRING_SWAP} />
          </span>
        </button>
      </div>

      <div className="demo-backup-actions">
        <motion.button
          type="button"
          whileTap={PRESS_TAP}
          transition={{ duration: 0.15, ease: EASE_OUT }}
          className="btn btn-secondary demo-json-btn"
          onClick={() => setExported((v) => !v)}
        >
          <span className="demo-btn-icon-slot" aria-hidden="true">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={exported ? 'check' : 'dl'}
                className="demo-btn-icon-inner"
                initial={iconHidden}
                animate={iconShown}
                exit={iconHidden}
                transition={SPRING_SWAP}
              >
                {exported ? <Check size={14} strokeWidth={2.2} /> : <Download size={14} strokeWidth={2} />}
              </motion.span>
            </AnimatePresence>
          </span>
          <span>{exported ? t('demo.exportedJson') : t('demo.exportJson')}</span>
        </motion.button>

        <div className="demo-lang-mini" role="group" aria-label="Preview language">
          {(['id', 'en'] as const).map((lang) => (
            <button
              key={lang}
              type="button"
              className={`demo-lang-mini-btn ${locale === lang ? 'active' : ''}`}
              onClick={() => setLocale(lang)}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {exported ? (
          <motion.pre
            key="json"
            className="demo-json-preview"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE_OUT } }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.15, ease: EASE_OUT } }}
          >{`{
  "app": "apexia",
  "sports": ["billiard", "badminton", "table-tennis"],
  "offline": ${offline},
  "tournaments": 4,
  "locale": "${locale}"
}`}</motion.pre>
        ) : (
          <motion.div
            key="summary"
            className="demo-storage-bar"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE_OUT } }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.15, ease: EASE_OUT } }}
          >
            <span>{t('demo.storageLocal')}</span>
            <strong>{t('demo.tournamentsSaved')}</strong>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
