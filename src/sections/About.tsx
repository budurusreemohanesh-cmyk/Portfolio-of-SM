import { useState, useEffect } from 'react';
import { SectionLabel } from "@/components/ui/SectionLabel";
import avatarImg from '../assets/images/avatar.jpg';

export function About() {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState<boolean>(true);
  const [winner, setWinner] = useState<string | null>(null);
  const [scores, setScores] = useState({ player: 0, sree: 0, draws: 0 });
  const [speechBubble, setSpeechBubble] = useState("Wanna play XO? Make your move!");

  const checkWinner = (boardState: (string | null)[]): string | null => {
    const winPatterns = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];
    for (const pattern of winPatterns) {
      const [a, b, c] = pattern;
      if (boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
        return boardState[a];
      }
    }
    if (boardState.every(cell => cell !== null)) {
      return 'Draw';
    }
    return null;
  };

  const findWinningMove = (boardState: (string | null)[], player: string): number => {
    const winPatterns = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];
    for (const pattern of winPatterns) {
      const [a, b, c] = pattern;
      if (boardState[a] === player && boardState[b] === player && boardState[c] === null) return c;
      if (boardState[a] === player && boardState[c] === player && boardState[b] === null) return b;
      if (boardState[b] === player && boardState[c] === player && boardState[a] === null) return a;
    }
    return -1;
  };

  const handleCellClick = (idx: number) => {
    if (board[idx] || winner || !isPlayerTurn) return;
    
    const newBoard = [...board];
    newBoard[idx] = 'X';
    setBoard(newBoard);
    
    const res = checkWinner(newBoard);
    if (res) {
      setWinner(res);
      if (res === 'X') {
        setScores(prev => ({ ...prev, player: prev.player + 1 }));
        setSpeechBubble("Wow, you beat me! You are really good!");
      } else {
        setScores(prev => ({ ...prev, draws: prev.draws + 1 }));
        setSpeechBubble("A draw! A worthy opponent.");
      }
    } else {
      setIsPlayerTurn(false);
      setSpeechBubble("Calculating my move... Let me see.");
    }
  };

  useEffect(() => {
    if (!isPlayerTurn && !winner) {
      const timer = setTimeout(() => {
        let move = findWinningMove(board, 'O');
        if (move === -1) {
          move = findWinningMove(board, 'X');
        }
        if (move === -1 && board[4] === null) {
          move = 4;
        }
        if (move === -1) {
          const corners = [0, 2, 6, 8].filter(i => board[i] === null);
          if (corners.length > 0) {
            move = corners[Math.floor(Math.random() * corners.length)];
          }
        }
        if (move === -1) {
          const available = board.map((c, i) => c === null ? i : -1).filter(i => i !== -1);
          if (available.length > 0) {
            move = available[Math.floor(Math.random() * available.length)];
          }
        }

        if (move !== -1) {
          const newBoard = [...board];
          newBoard[move] = 'O';
          setBoard(newBoard);
          
          const res = checkWinner(newBoard);
          if (res) {
            setWinner(res);
            if (res === 'O') {
              setScores(prev => ({ ...prev, sree: prev.sree + 1 }));
              setSpeechBubble("I win! Don't worry, you can always try again.");
            } else {
              setScores(prev => ({ ...prev, draws: prev.draws + 1 }));
              setSpeechBubble("A draw! A worthy opponent.");
            }
          } else {
            setIsPlayerTurn(true);
            const taunts = [
              "Boom! How's that?",
              "Think you can block this?",
              "Your turn, show me your best!",
              "A classic defense. Let's see what is next."
            ];
            setSpeechBubble(taunts[Math.floor(Math.random() * taunts.length)]);
          }
        }
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [isPlayerTurn, board, winner]);

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setIsPlayerTurn(true);
    setSpeechBubble("New game! Make your move.");
  };

  const resetScores = () => {
    setScores({ player: 0, sree: 0, draws: 0 });
    setSpeechBubble("Scores reset! Let's start fresh.");
  };

  return (
    <section id="about" className="flex-grow relative z-10 px-6 md:px-[48px] py-24 md:py-32 w-full max-w-[1440px] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
      {/* Left Column */}
      <div className="w-full lg:w-1/2 flex flex-col gap-12">
        <div className="flex flex-col gap-6 items-start">
          <SectionLabel className="rotate-[-2deg]">ABOUT ME</SectionLabel>
          <h1 className="text-section-title text-black uppercase leading-tight bg-neo-muted border-4 border-black px-4 py-2 shadow-neo-sm inline-block">
            I design systems that feel inevitable.
          </h1>
          <div className="flex flex-col gap-4 text-black font-body font-bold text-[18px]">
            <p>
              My approach to digital product design is rooted in architectural principles. I strip away the superfluous until only the essential structure remains, allowing functionality and aesthetics to emerge from the void. Every component must justify its existence.
            </p>
            <p>
              I specialize in creating high-tension, precision interfaces that bridge the gap between technical complexity and intuitive human interaction. By leveraging motion, light, and semantic space, I build experiences that feel less like software and more like physical instruments.
            </p>
          </div>
          <blockquote className="font-display font-black text-[24px] text-black border-l-8 border-black bg-neo-secondary p-6 shadow-neo-sm mt-4 uppercase rotate-[1deg]">
            "Design is not just what it looks like and feels like. Design is how it works."
          </blockquote>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 pt-8 border-t-8 border-black mt-8">
          <div className="flex flex-col gap-1 bg-white border-4 border-black p-4 shadow-neo-sm rotate-[-2deg]">
            <span className="font-display font-black text-[40px] leading-none text-black">3+</span>
            <span className="text-label-small text-black font-bold uppercase tracking-wider">Years</span>
          </div>
          <div className="flex flex-col gap-1 bg-white border-4 border-black p-4 shadow-neo-sm rotate-[1deg]">
            <span className="font-display font-black text-[40px] leading-none text-black">10+</span>
            <span className="text-label-small text-black font-bold uppercase tracking-wider">Projects</span>
          </div>
          <div className="flex flex-col gap-1 bg-white border-4 border-black p-4 shadow-neo-sm rotate-[2deg]">
            <span className="font-display font-black text-[40px] leading-none text-black">2</span>
            <span className="text-label-small text-black font-bold uppercase tracking-wider">Hackathons</span>
          </div>
          <div className="flex flex-col gap-1 bg-white border-4 border-black p-4 shadow-neo-sm rotate-[-1deg]">
            <span className="font-display font-black text-[40px] leading-none text-black">1</span>
            <span className="text-label-small text-black font-bold uppercase tracking-wider">GDG Role</span>
          </div>
        </div>
      </div>

      {/* Right Column (Playful Sree's Dossier & XO Game) */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center">
        <div className="bg-white border-8 border-black p-6 shadow-neo-lg relative flex flex-col gap-6">
          {/* Label */}
          <div className="absolute top-[-24px] right-[24px] px-4 py-2 border-4 border-black bg-neo-accent text-white font-display font-black rotate-[2deg] shadow-neo-sm uppercase text-sm">
            Playground
          </div>

          {/* Quick Summary Block */}
          <div className="border-b-4 border-black pb-4">
            <h3 className="text-2xl font-display font-black uppercase mb-3 text-black">Quick Summary</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-black uppercase text-black/75">
              <div className="bg-neo-muted/20 border-2 border-black p-2.5 rounded-none flex items-center gap-2">
                <span>🎓</span> AI & ML @ IIT Tirupati
              </div>
              <div className="bg-neo-secondary/20 border-2 border-black p-2.5 rounded-none flex items-center gap-2">
                <span>📱</span> Flutter Mobile Dev
              </div>
              <div className="bg-neo-accent/10 border-2 border-black p-2.5 rounded-none flex items-center gap-2">
                <span>🌐</span> React Web Developer
              </div>
              <div className="bg-[#FF6B6B]/15 border-2 border-black p-2.5 rounded-none flex items-center gap-2">
                <span>🎨</span> GDG Design Lead
              </div>
            </div>
          </div>

          {/* Speech Bubble / Chat from Sree */}
          <div className="flex gap-4 items-center bg-neo-muted/10 border-4 border-black p-3.5 relative rotate-[-0.5deg]">
            <div className="w-12 h-12 border-2 border-black rounded-full overflow-hidden bg-neo-secondary shrink-0 shadow-neo-sm">
              <img src={avatarImg} alt="Sree portrait" className="w-full h-full object-cover" />
            </div>
            <div className="flex-grow">
              <span className="block text-[10px] font-black text-black/50 uppercase tracking-widest">Sree Mohanesh:</span>
              <p className="font-body text-sm font-bold text-black italic mt-0.5 leading-snug">
                "{speechBubble}"
              </p>
            </div>
          </div>

          {/* XO Game Interface */}
          <div className="flex flex-col items-center gap-4">
            {/* Score Tracker */}
            <div className="flex justify-between w-full border-4 border-black bg-white px-4 py-2.5 font-display font-black text-xs uppercase shadow-neo-sm">
              <span className="text-[#FF6B6B]">You (X): {scores.player}</span>
              <span className="text-black/50">Draws: {scores.draws}</span>
              <span className="text-neo-accent">Sree (O): {scores.sree}</span>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-3 gap-2 bg-black border-4 border-black p-2 w-[240px] h-[240px] shadow-neo-sm">
              {board.map((cell, idx) => (
                <button
                  key={idx}
                  onClick={() => handleCellClick(idx)}
                  disabled={cell !== null || winner !== null || !isPlayerTurn}
                  className={`w-full h-full border-2 border-black flex items-center justify-center font-display font-black text-3xl uppercase transition-all duration-75 ${
                    cell === 'X'
                      ? 'bg-[#FF6B6B] text-white shadow-none translate-y-0.5'
                      : cell === 'O'
                      ? 'bg-neo-accent text-white shadow-none translate-y-0.5'
                      : 'bg-white hover:bg-neo-secondary text-black hover:-translate-y-0.5 active:translate-y-0.5'
                  }`}
                >
                  {cell}
                </button>
              ))}
            </div>

            {/* Reset / Action Buttons */}
            <div className="flex gap-2 w-full mt-2">
              <button
                onClick={resetGame}
                className="flex-grow py-3 border-4 border-black bg-neo-secondary text-black font-display font-black uppercase tracking-wider text-xs shadow-neo-sm hover:translate-y-0.5 hover:shadow-none active:translate-y-1 transition-all"
              >
                {winner ? "Play Again" : "Reset Game"}
              </button>
              <button
                onClick={resetScores}
                className="px-4 py-3 border-4 border-black bg-white text-black font-display font-black uppercase text-xs shadow-neo-sm hover:translate-y-0.5 hover:shadow-none active:translate-y-1 transition-all"
              >
                Reset Scores
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
