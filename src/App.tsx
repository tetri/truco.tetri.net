import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface GameState {
  team1Score: number;
  team2Score: number;
  team1Name: string;
  team2Name: string;
  maxScore: number;
  history: { team: 1 | 2; points: number; timestamp: number }[];
  theme: "classic" | "royal" | "midnight";
}

const STORAGE_KEY = "truco-scorer-v3";

function App() {
  const [gameState, setGameState] = useState<GameState>(() => {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        // Ensure theme exists in migration
        if (!parsed.theme) parsed.theme = "classic";
        return parsed;
      } catch (e) {
        console.error("Failed to load state", e);
      }
    }
    return {
      team1Score: 0,
      team2Score: 0,
      team1Name: "NÓS",
      team2Name: "ELES",
      maxScore: 12,
      history: [],
      theme: "classic",
    };
  });

  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Sync theme with HTML attribute
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", gameState.theme);
  }, [gameState.theme]);

  // Save state
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
  }, [gameState]);

  const updateScore = (team: 1 | 2, points: number) => {
    setGameState((prev) => {
      const currentScore = team === 1 ? prev.team1Score : prev.team2Score;
      const newScore = Math.max(
        0,
        Math.min(prev.maxScore, currentScore + points),
      );

      if (newScore === currentScore) return prev;

      return {
        ...prev,
        team1Score: team === 1 ? newScore : prev.team1Score,
        team2Score: team === 2 ? newScore : prev.team2Score,
        history: [...prev.history, { team, points, timestamp: Date.now() }],
      };
    });
  };

  const undoLast = () => {
    setGameState((prev) => {
      if (prev.history.length === 0) return prev;
      const lastAction = prev.history[prev.history.length - 1];
      const newHistory = prev.history.slice(0, -1);

      return {
        ...prev,
        team1Score:
          lastAction.team === 1
            ? prev.team1Score - lastAction.points
            : prev.team1Score,
        team2Score:
          lastAction.team === 2
            ? prev.team2Score - lastAction.points
            : prev.team2Score,
        history: newHistory,
      };
    });
  };

  const resetGame = () => {
    setGameState((prev) => ({
      ...prev,
      team1Score: 0,
      team2Score: 0,
      history: [],
    }));
    setShowResetConfirm(false);
  };

  const changeTheme = (newTheme: GameState["theme"]) => {
    setGameState((prev) => ({ ...prev, theme: newTheme }));
  };

  const winner =
    gameState.team1Score >= gameState.maxScore
      ? gameState.team1Name
      : gameState.team2Score >= gameState.maxScore
        ? gameState.team2Name
        : null;

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto relative shadow-2xl overflow-hidden dynamic-bg ui-font">
      {/* Header */}
      <header className="pt-8 pb-4 px-6 flex justify-between items-center z-10">
        <div className="flex flex-col">
          <h1
            className="text-2xl tracking-widest text-[var(--theme-accent)]"
            style={{ fontFamily: "var(--theme-font-score)" }}
          >
            TRUCO
          </h1>
          <div className="flex gap-2 mt-1">
            <button
              onClick={() => changeTheme("classic")}
              className={`theme-dot bg-[#10b981] ${gameState.theme === "classic" ? "active" : ""}`}
            />
            <button
              onClick={() => changeTheme("royal")}
              className={`theme-dot bg-[#fbbf24] ${gameState.theme === "royal" ? "active" : ""}`}
            />
            <button
              onClick={() => changeTheme("midnight")}
              className={`theme-dot bg-[#3b82f6] ${gameState.theme === "midnight" ? "active" : ""}`}
            />
          </div>
        </div>
        <button
          onClick={() => setShowResetConfirm(true)}
          className="p-3 bg-white/5 rounded-full border border-white/5 active:rotate-180 transition-transform duration-500"
        >
          <svg
            className="w-5 h-5 text-zinc-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
        </button>
      </header>

      {/* Main Score Area */}
      <main className="flex-1 px-4 flex flex-col gap-6 z-10 py-4">
        <div className="grid grid-cols-2 gap-4 flex-1">
          {/* Team 1 Score Card */}
          <ScoreCard
            name={gameState.team1Name}
            score={gameState.team1Score}
            onNameChange={(name: string) =>
              setGameState((p) => ({ ...p, team1Name: name }))
            }
            accentColor="team1"
            isWinner={winner === gameState.team1Name}
          />

          {/* Team 2 Score Card */}
          <ScoreCard
            name={gameState.team2Name}
            score={gameState.team2Score}
            onNameChange={(name: string) =>
              setGameState((p) => ({ ...p, team2Name: name }))
            }
            accentColor="team2"
            isWinner={winner === gameState.team2Name}
          />
        </div>

        {/* Controls Section */}
        <div className="glass-card mb-8 p-6 flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-8">
            {/* Team 1 Buttons */}
            <div className="flex flex-col gap-3">
              <ScoreButton
                onClick={() => updateScore(1, 1)}
                label="+1"
                subtext="TENTO"
                type="team1"
              />
              <div className="grid grid-cols-2 gap-2">
                <ScoreButton
                  onClick={() => updateScore(1, 3)}
                  label="+3"
                  type="team1"
                  small
                />
                <ScoreButton
                  onClick={() => updateScore(1, 6)}
                  label="+6"
                  type="team1"
                  small
                />
              </div>
            </div>

            {/* Team 2 Buttons */}
            <div className="flex flex-col gap-3">
              <ScoreButton
                onClick={() => updateScore(2, 1)}
                label="+1"
                subtext="TENTO"
                type="team2"
              />
              <div className="grid grid-cols-2 gap-2">
                <ScoreButton
                  onClick={() => updateScore(2, 3)}
                  label="+3"
                  type="team2"
                  small
                />
                <ScoreButton
                  onClick={() => updateScore(2, 6)}
                  label="+6"
                  type="team2"
                  small
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-white/5">
            <button
              onClick={undoLast}
              disabled={gameState.history.length === 0}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-white/5 rounded-xl text-zinc-400 disabled:opacity-10 active:scale-95 transition-all"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"
                />
              </svg>
              <span className="text-xs font-bold uppercase tracking-widest">
                Desfazer
              </span>
            </button>

            <div className="flex gap-2">
              <ScoreButton
                onClick={() => updateScore(1, 12)}
                label="+12"
                type="gold"
                mini
              />
              <ScoreButton
                onClick={() => updateScore(2, 12)}
                label="+12"
                type="gold"
                mini
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 flex flex-col items-center gap-4">
        <a href="https://tetri.net" className="group flex items-center gap-2 no-underline">
          <span className="text-xl font-extrabold font-sans tracking-tighter text-white transition-all group-hover:tracking-normal">
            tetri<span className="text-blue-400">.</span>net
          </span>
        </a>
        <span className="text-[10px] text-zinc-400 tracking-widest font-medium uppercase opacity-30">
          © 2026 TRUCO
        </span>
      </footer>

      {/* Modals & Overlays */}
      <AnimatePresence>
        {showResetConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-8 text-center"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-zinc-900 border border-white/10 p-8 rounded-[40px] shadow-2xl"
            >
              <div className="text-4xl mb-4">🔄</div>
              <h2
                className="text-2xl tracking-wider mb-2"
                style={{ fontFamily: "var(--theme-font-score)" }}
              >
                RECOMEÇAR?
              </h2>
              <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
                Isso apagará o placar atual e o histórico desta partida.
              </p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={resetGame}
                  className="w-full py-4 bg-[var(--theme-accent)] text-zinc-950 font-bold rounded-2xl active:scale-95 transition-all"
                >
                  SIM, RECOMEÇAR
                </button>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="w-full py-4 bg-zinc-800 text-zinc-400 font-bold rounded-2xl active:scale-95 transition-all"
                >
                  CANCELAR
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {winner && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-50 bg-[var(--theme-bg)]/90 backdrop-blur-2xl flex flex-col items-center justify-center p-8 text-center"
          >
            <div className="text-8xl animate-bounce mb-8">🏆</div>
            <h2
              className="text-6xl text-white mb-2 tracking-tighter"
              style={{ fontFamily: "var(--theme-font-score)" }}
            >
              VITÓRIA!
            </h2>
            <p
              className="font-bebas text-3xl mb-12 tracking-widest text-[var(--theme-accent)]"
              style={{ fontFamily: "var(--theme-font-score)" }}
            >
              {winner}
            </p>
            <button
              onClick={resetGame}
              className="px-12 py-5 bg-white text-zinc-950 font-black text-xl rounded-full shadow-2xl active:scale-95 transition-all"
            >
              NOVA PARTIDA
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ScoreCard({
  name,
  score,
  onNameChange,
  accentColor,
  isWinner,
}: {
  name: string;
  score: number;
  onNameChange: (name: string) => void;
  accentColor: "team1" | "team2";
  isWinner: boolean;
}) {
  const isTeam1 = accentColor === "team1";
  const glowStyle = isWinner ? { boxShadow: `0 0 40px var(--theme-glow)` } : {};

  return (
    <div
      style={glowStyle}
      className={`relative flex flex-col rounded-[32px] border border-white/5 bg-white/5 p-4 justify-between transition-all duration-500 ${isWinner ? "scale-105 border-white/20 z-20" : ""}`}
    >
      <input
        type="text"
        value={name}
        onChange={(e) => onNameChange(e.target.value.toUpperCase())}
        className="w-full bg-transparent text-center text-2xl tracking-widest text-zinc-400 focus:text-white outline-none transition-colors"
        style={{ fontFamily: "var(--theme-font-score)" }}
      />
      <div className="flex-1 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={score}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`score-display ${isTeam1 ? "text-[var(--theme-accent)]" : "text-zinc-100"}`}
          >
            {score}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="flex justify-center gap-1">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`w-1 h-3 rounded-full ${i < score ? "bg-[var(--theme-accent)]" : "bg-white/10"}`}
          />
        ))}
      </div>
    </div>
  );
}

function ScoreButton({
  onClick,
  label,
  subtext,
  type,
  small,
  mini,
}: {
  onClick: () => void;
  label: string;
  subtext?: string;
  type: "team1" | "team2" | "gold";
  small?: boolean;
  mini?: boolean;
}) {
  const colorClasses = {
    team1: "bg-[var(--theme-accent)] text-zinc-950 shadow-[var(--theme-glow)]",
    team2: "bg-white/10 text-white hover:bg-white/20",
    gold: "bg-amber-500 text-amber-950 shadow-amber-900/40",
  };

  return (
    <button
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center active:scale-90 transition-all shadow-lg font-bold
        ${small ? "py-3" : mini ? "px-4 py-2" : "py-5"}
        ${mini ? "rounded-lg" : "rounded-2xl"}
        ${colorClasses[type]}
      `}
    >
      <span
        className={`${small || mini ? "text-lg" : "text-3xl"} leading-none`}
        style={{ fontFamily: "var(--theme-font-score)" }}
      >
        {label}
      </span>
      {subtext && (
        <span className="text-[10px] font-black tracking-tighter opacity-70 leading-none mt-1">
          {subtext}
        </span>
      )}
    </button>
  );
}

export default App;
