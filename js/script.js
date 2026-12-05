/**
 * =========================================================
 * CHESS.COM INSPIRED HOMEPAGE — INTERACTIVE JAVASCRIPT
 * Features:
 * 1. Toast Notification System for button feedback & alerts
 * 2. Responsive Mobile Navigation Drawer & Active Nav Tracking
 * 3. Interactive 8x8 Chessboard with Legal Move Validation & Checkmate Detection
 * 4. Chess Bot AI (Easy 600, Coach 1200, Master 1800) + Live Match Clocks
 * 5. Play Matchmaking & Sign Up / Log In Modals with Validation
 * 6. Live Hero Statistics Counter & Skill Level Selector
 * =========================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  /* -------------------------------------------------------
     1. TOAST ALERT / MESSAGE SYSTEM
     ------------------------------------------------------- */
  const toastContainer = document.getElementById('toastContainer');

  /**
   * Displays a clean, dismissible toast notification.
   * @param {string} title - Bold alert heading
   * @param {string} message - Descriptive feedback text
   */
  function showToast(title, message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');

    toast.innerHTML = `
      <div>
        <strong class="toast-title">${title}</strong>
        <p class="toast-message">${message}</p>
      </div>
      <button type="button" class="toast-dismiss" aria-label="Dismiss notification">&times;</button>
    `;

    const dismissBtn = toast.querySelector('.toast-dismiss');
    dismissBtn.addEventListener('click', () => toast.remove());

    toastContainer.appendChild(toast);

    setTimeout(() => {
      if (toast.parentNode) {
        toast.remove();
      }
    }, 4200);
  }

  /* -------------------------------------------------------
     2. MOBILE NAVIGATION DRAWER & ACTIVE LINK HIGHLIGHT
     ------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.nav-link');

  function closeMobileMenu() {
    mainNav.classList.remove('open');
    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
      closeMobileMenu();
    });
  });

  /* -------------------------------------------------------
     3. LIVE HERO STATS COUNTER
     ------------------------------------------------------- */
  const gamesCounterEl = document.getElementById('gamesCounter');
  const playersCounterEl = document.getElementById('playersCounter');
  let gamesToday = 14820410;
  let playingNow = 284590;

  setInterval(() => {
    gamesToday += Math.floor(Math.random() * 14) + 3;
    playingNow += Math.floor(Math.random() * 11) - 4;
    gamesCounterEl.textContent = gamesToday.toLocaleString('en-US');
    playersCounterEl.textContent = playingNow.toLocaleString('en-US');
  }, 2800);

  /* -------------------------------------------------------
     4. INTERACTIVE 8x8 CHESSBOARD ENGINE + CHESS BOT AI
     ------------------------------------------------------- */
  const boardEl = document.getElementById('chessboard');
  const turnDotEl = document.getElementById('turnDot');
  const turnTextEl = document.getElementById('turnText');
  const gameModeBadgeEl = document.getElementById('gameModeBadge');
  const boardCaptionEl = document.getElementById('boardCaption');
  const moveHistoryEl = document.getElementById('moveHistory');
  const topPlayerNameEl = document.getElementById('topPlayerName');
  const topPlayerRatingEl = document.getElementById('topPlayerRating');
  const bottomPlayerNameEl = document.getElementById('bottomPlayerName');
  const topClockEl = document.getElementById('topClock');
  const bottomClockEl = document.getElementById('bottomClock');

  const modeBotBtn = document.getElementById('modeBotBtn');
  const modeLocalBtn = document.getElementById('modeLocalBtn');
  const botDifficultyRow = document.getElementById('botDifficultyRow');
  const diffBtns = document.querySelectorAll('.diff-btn');
  const presetBtns = document.querySelectorAll('.preset-btn');
  const hintBtn = document.getElementById('hintBtn');
  const flipBoardBtn = document.getElementById('flipBoardBtn');
  const resetBoardBtn = document.getElementById('resetBoardBtn');

  const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const PIECE_VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };

  const BOT_PROFILES = {
    easy: { name: 'Bot Rook', rating: 600, label: 'Easy (600)' },
    medium: { name: 'Coach Bot', rating: 1200, label: 'Coach (1200)' },
    hard: { name: 'GM MagnusBot', rating: 1800, label: 'Master (1800)' },
  };

  const PRESETS = {
    standard: {
      caption: 'Make your opening move as White!',
      hint: { from: [6, 4], to: [4, 4], text: 'Try 1. e4 to control the center of the board!' },
      turn: 'w',
      board: [
        ['br', 'bn', 'bb', 'bq', 'bk', 'bb', 'bn', 'br'],
        ['bp', 'bp', 'bp', 'bp', 'bp', 'bp', 'bp', 'bp'],
        [null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null],
        ['wp', 'wp', 'wp', 'wp', 'wp', 'wp', 'wp', 'wp'],
        ['wr', 'wn', 'wb', 'wq', 'wk', 'wb', 'wn', 'wr'],
      ],
    },
    puzzle: {
      caption: 'Daily Puzzle (White to Move): Find the forced Mate in 2!',
      hint: { from: [5, 5], to: [1, 5], text: 'Puzzle Hint: Strike f7 with your Queen (Qf3 → f7+)!' },
      turn: 'w',
      board: [
        [null, null, null, null, 'br', null, 'bk', null],
        [null, null, null, null, null, 'bp', 'bp', 'bp'],
        [null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null],
        [null, null, 'wb', null, null, null, null, null],
        [null, null, null, null, null, 'wq', null, null],
        [null, null, null, null, null, null, 'wp', 'wp'],
        [null, null, null, null, 'wr', null, 'wk', null],
      ],
    },
    sicilian: {
      caption: 'Sicilian Defense (1. e4 c5 2. Nf3 d6). Explore sharp tactical counterplay!',
      hint: { from: [6, 3], to: [4, 3], text: 'Opening Hint: Play 3. d4 to open the center!' },
      turn: 'w',
      board: [
        ['br', 'bn', 'bb', 'bq', 'bk', 'bb', 'bn', 'br'],
        ['bp', 'bp', null, null, 'bp', 'bp', 'bp', 'bp'],
        [null, null, null, 'bp', null, null, null, null],
        [null, null, 'bp', null, null, null, null, null],
        [null, null, null, null, 'wp', null, null, null],
        [null, null, null, null, null, 'wn', null, null],
        ['wp', 'wp', 'wp', 'wp', null, 'wp', 'wp', 'wp'],
        ['wr', 'wn', 'wb', 'wq', 'wk', 'wb', null, 'wr'],
      ],
    },
    queensGambit: {
      caption: "Queen's Gambit Declined (1. d4 d5 2. c4 e6). Classic positional battle!",
      hint: { from: [7, 1], to: [5, 2], text: 'Opening Hint: Develop your Knight with Nc3!' },
      turn: 'w',
      board: [
        ['br', 'bn', 'bb', 'bq', 'bk', 'bb', 'bn', 'br'],
        ['bp', 'bp', 'bp', null, null, 'bp', 'bp', 'bp'],
        [null, null, null, null, 'bp', null, null, null],
        [null, null, null, 'bp', null, null, null, null],
        [null, null, 'wp', 'wp', null, null, null, null],
        [null, null, null, null, null, null, null, null],
        ['wp', 'wp', null, null, 'wp', 'wp', 'wp', 'wp'],
        ['wr', 'wn', 'wb', 'wq', 'wk', 'wb', 'wn', 'wr'],
      ],
    },
  };

  let currentPreset = 'standard';
  let boardState = [];
  let currentTurn = 'w';
  let selectedSquare = null;
  let validTargets = [];
  let lastMove = null;
  let hintSquares = [];
  let moveHistory = [];
  let isFlipped = false;

  // Bot & Match state
  let gameMode = 'bot'; // 'bot' | 'local'
  let botDifficulty = 'medium'; // 'easy' | 'medium' | 'hard'
  let isBotThinking = false;
  let botTimerId = null;
  let isGameOver = false;
  let matchSeconds = 600;
  let whiteClockSec = 600;
  let blackClockSec = 600;
  let clockIntervalId = null;
  let clockStarted = false;

  function cloneBoard(grid) {
    return grid.map((row) => [...row]);
  }

  function isInsideBoard(r, c) {
    return r >= 0 && r < 8 && c >= 0 && c < 8;
  }

  function formatClock(seconds) {
    const safe = Math.max(0, seconds);
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  function updateClockDisplay() {
    topClockEl.textContent = formatClock(blackClockSec);
    bottomClockEl.textContent = formatClock(whiteClockSec);
    bottomClockEl.classList.toggle('active-clock', !isGameOver && currentTurn === 'w');
    topClockEl.classList.toggle('active-clock', !isGameOver && currentTurn === 'b');
  }

  function stopClock() {
    if (clockIntervalId) {
      clearInterval(clockIntervalId);
      clockIntervalId = null;
    }
    clockStarted = false;
  }

  function startClockIfNeeded() {
    if (clockStarted || isGameOver) return;
    clockStarted = true;
    clockIntervalId = setInterval(() => {
      if (isGameOver) {
        stopClock();
        return;
      }
      if (currentTurn === 'w') {
        whiteClockSec -= 1;
      } else {
        blackClockSec -= 1;
      }
      updateClockDisplay();

      if (whiteClockSec <= 0 || blackClockSec <= 0) {
        const loser = whiteClockSec <= 0 ? 'White' : 'Black';
        const winner = whiteClockSec <= 0 ? 'Black' : 'White';
        isGameOver = true;
        stopClock();
        turnTextEl.textContent = `Time Out — ${winner} Wins!`;
        boardCaptionEl.textContent = `${loser} ran out of time. Click "New Match" to play again!`;
        showToast('Time Out!', `${winner} wins on time!`);
      }
    }, 1000);
  }

  function updateOpponentHeader(customTitle, customRating) {
    if (customTitle) {
      topPlayerNameEl.textContent = customTitle;
      topPlayerRatingEl.textContent = `(${customRating})`;
      bottomPlayerNameEl.textContent = 'You (White)';
      return;
    }

    if (gameMode === 'bot') {
      const profile = BOT_PROFILES[botDifficulty];
      topPlayerNameEl.textContent = profile.name;
      topPlayerRatingEl.textContent = `(${profile.rating})`;
      bottomPlayerNameEl.textContent = 'You (White)';
      gameModeBadgeEl.textContent = 'vs Bot';
    } else {
      topPlayerNameEl.textContent = 'Player 2 (Black)';
      topPlayerRatingEl.textContent = '(Local)';
      bottomPlayerNameEl.textContent = 'Player 1 (White)';
      gameModeBadgeEl.textContent = '2-Player';
    }
  }

  /**
   * Generates pseudo-legal moves for a piece on any board grid.
   */
  function getPseudoMoves(grid, row, col) {
    const piece = grid[row][col];
    if (!piece) return [];

    const color = piece[0];
    const type = piece[1];
    const moves = [];

    const addRayMoves = (directions) => {
      directions.forEach(([dr, dc]) => {
        let nr = row + dr;
        let nc = col + dc;
        while (isInsideBoard(nr, nc)) {
          const target = grid[nr][nc];
          if (!target) {
            moves.push([nr, nc]);
          } else {
            if (target[0] !== color) moves.push([nr, nc]);
            break;
          }
          nr += dr;
          nc += dc;
        }
      });
    };

    if (type === 'p') {
      const dir = color === 'w' ? -1 : 1;
      const startRow = color === 'w' ? 6 : 1;

      if (isInsideBoard(row + dir, col) && !grid[row + dir][col]) {
        moves.push([row + dir, col]);
        if (row === startRow && !grid[row + dir * 2][col]) {
          moves.push([row + dir * 2, col]);
        }
      }
      [-1, 1].forEach((dc) => {
        const nr = row + dir;
        const nc = col + dc;
        if (isInsideBoard(nr, nc) && grid[nr][nc] && grid[nr][nc][0] !== color) {
          moves.push([nr, nc]);
        }
      });
    } else if (type === 'n') {
      const jumps = [
        [-2, -1], [-2, 1], [-1, -2], [-1, 2],
        [1, -2], [1, 2], [2, -1], [2, 1],
      ];
      jumps.forEach(([dr, dc]) => {
        const nr = row + dr;
        const nc = col + dc;
        if (isInsideBoard(nr, nc) && (!grid[nr][nc] || grid[nr][nc][0] !== color)) {
          moves.push([nr, nc]);
        }
      });
    } else if (type === 'b') {
      addRayMoves([[-1, -1], [-1, 1], [1, -1], [1, 1]]);
    } else if (type === 'r') {
      addRayMoves([[-1, 0], [1, 0], [0, -1], [0, 1]]);
    } else if (type === 'q') {
      addRayMoves([
        [-1, -1], [-1, 1], [1, -1], [1, 1],
        [-1, 0], [1, 0], [0, -1], [0, 1],
      ]);
    } else if (type === 'k') {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = row + dr;
          const nc = col + dc;
          if (isInsideBoard(nr, nc) && (!grid[nr][nc] || grid[nr][nc][0] !== color)) {
            moves.push([nr, nc]);
          }
        }
      }
    }

    return moves;
  }

  function findKing(grid, color) {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (grid[r][c] === `${color}k`) return [r, c];
      }
    }
    return null;
  }

  function isSquareAttacked(grid, targetR, targetC, attackerColor) {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const piece = grid[r][c];
        if (!piece || piece[0] !== attackerColor) continue;

        // Pawn attacks diagonally even when empty
        if (piece[1] === 'p') {
          const dir = attackerColor === 'w' ? -1 : 1;
          if (r + dir === targetR && Math.abs(c - targetC) === 1) {
            return true;
          }
          continue;
        }

        const moves = getPseudoMoves(grid, r, c);
        if (moves.some(([mr, mc]) => mr === targetR && mc === targetC)) {
          return true;
        }
      }
    }
    return false;
  }

  function isInCheck(grid, color) {
    const kingPos = findKing(grid, color);
    if (!kingPos) return false;
    const enemy = color === 'w' ? 'b' : 'w';
    return isSquareAttacked(grid, kingPos[0], kingPos[1], enemy);
  }

  function simulateMove(grid, fromR, fromC, toR, toC) {
    const nextGrid = cloneBoard(grid);
    const movingPiece = nextGrid[fromR][fromC];
    nextGrid[toR][toC] = movingPiece;
    nextGrid[fromR][fromC] = null;
    if (movingPiece && movingPiece[1] === 'p' && (toR === 0 || toR === 7)) {
      nextGrid[toR][toC] = `${movingPiece[0]}q`;
    }
    return nextGrid;
  }

  /**
   * Filters pseudo-legal moves so the moving side cannot leave its King in check.
   */
  function getLegalMoves(grid, row, col) {
    const piece = grid[row][col];
    if (!piece) return [];
    const color = piece[0];
    return getPseudoMoves(grid, row, col).filter(([toR, toC]) => {
      const nextGrid = simulateMove(grid, row, col, toR, toC);
      return !isInCheck(nextGrid, color);
    });
  }

  function getAllLegalMoves(grid, color) {
    const all = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (grid[r][c] && grid[r][c][0] === color) {
          const targets = getLegalMoves(grid, r, c);
          targets.forEach(([toR, toC]) => {
            all.push({ fromR: r, fromC: c, toR, toC });
          });
        }
      }
    }
    return all;
  }

  function evaluateBoard(grid) {
    let score = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const piece = grid[r][c];
        if (!piece) continue;
        const colorSign = piece[0] === 'b' ? 1 : -1;
        const baseVal = PIECE_VALUES[piece[1]] || 0;

        // Center control bonus
        const centerDist = Math.abs(3.5 - r) + Math.abs(3.5 - c);
        const positional = (7 - centerDist) * 4;
        const pawnPush = piece[1] === 'p' ? (piece[0] === 'b' ? r * 6 : (7 - r) * 6) : 0;

        score += colorSign * (baseVal + positional + pawnPush);
      }
    }
    return score;
  }

  /**
   * Selects a move for the Black Bot based on the selected difficulty level.
   */
  function chooseBotMove() {
    const legalMoves = getAllLegalMoves(boardState, 'b');
    if (legalMoves.length === 0) return null;

    // Easy (600): mostly random moves with slight preference for captures
    if (botDifficulty === 'easy') {
      const captures = legalMoves.filter((m) => boardState[m.toR][m.toC]);
      if (captures.length > 0 && Math.random() < 0.65) {
        return captures[Math.floor(Math.random() * captures.length)];
      }
      return legalMoves[Math.floor(Math.random() * legalMoves.length)];
    }

    // Medium (1200): 1-ply tactical heuristic evaluation
    if (botDifficulty === 'medium') {
      let bestScore = -Infinity;
      let bestMoves = [];

      legalMoves.forEach((move) => {
        const captured = boardState[move.toR][move.toC];
        const moving = boardState[move.fromR][move.fromC];
        const nextGrid = simulateMove(boardState, move.fromR, move.fromC, move.toR, move.toC);

        let score = evaluateBoard(nextGrid);
        if (captured) score += (PIECE_VALUES[captured[1]] || 0) * 0.4;
        if (isInCheck(nextGrid, 'w')) score += 45;
        if (isSquareAttacked(nextGrid, move.toR, move.toC, 'w')) {
          score -= (PIECE_VALUES[moving[1]] || 0) * 0.45;
        }
        score += Math.random() * 12;

        if (score > bestScore) {
          bestScore = score;
          bestMoves = [move];
        } else if (Math.abs(score - bestScore) < 5) {
          bestMoves.push(move);
        }
      });

      return bestMoves[Math.floor(Math.random() * bestMoves.length)];
    }

    // Hard (1800): 2-ply minimax lookahead (Bot move -> White best reply)
    let bestMinimax = -Infinity;
    let bestMoves = [];

    legalMoves.forEach((move) => {
      const afterBot = simulateMove(boardState, move.fromR, move.fromC, move.toR, move.toC);
      const whiteReplies = getAllLegalMoves(afterBot, 'w');

      let worstReplyScore;
      if (whiteReplies.length === 0) {
        worstReplyScore = isInCheck(afterBot, 'w') ? 100000 : 0;
      } else {
        worstReplyScore = Infinity;
        whiteReplies.forEach((reply) => {
          const afterWhite = simulateMove(afterBot, reply.fromR, reply.fromC, reply.toR, reply.toC);
          const evalScore = evaluateBoard(afterWhite);
          if (evalScore < worstReplyScore) {
            worstReplyScore = evalScore;
          }
        });
      }

      if (isInCheck(afterBot, 'w')) worstReplyScore += 30;
      const jittered = worstReplyScore + Math.random() * 6;

      if (jittered > bestMinimax) {
        bestMinimax = jittered;
        bestMoves = [move];
      }
    });

    return bestMoves[Math.floor(Math.random() * bestMoves.length)];
  }

  function formatMoveNotation(piece, fromR, fromC, toR, toC, captured, suffix = '') {
    const pieceLetter = piece[1] === 'p' ? '' : piece[1].toUpperCase();
    const targetSquare = `${FILES[toC]}${8 - toR}`;
    if (piece[1] === 'p' && captured) {
      return `${FILES[fromC]}x${targetSquare}${suffix}`;
    }
    return `${pieceLetter}${captured ? 'x' : ''}${targetSquare}${suffix}`;
  }

  function updateSidebarUI() {
    turnDotEl.className = `turn-dot ${currentTurn === 'w' ? 'white-dot' : 'black-dot'}`;

    if (!isGameOver) {
      if (isBotThinking) {
        turnTextEl.textContent = `${topPlayerNameEl.textContent} is thinking...`;
      } else {
        turnTextEl.textContent = currentTurn === 'w' ? 'White to Move' : 'Black to Move';
      }
    }

    if (moveHistory.length === 0) {
      moveHistoryEl.innerHTML = '<span class="move-placeholder">No moves played yet.</span>';
      return;
    }

    moveHistoryEl.innerHTML = '';
    for (let i = 0; i < moveHistory.length; i += 2) {
      const moveNum = Math.floor(i / 2) + 1;
      const whiteMove = moveHistory[i];
      const blackMove = moveHistory[i + 1] ? ` ${moveHistory[i + 1]}` : '';
      const chip = document.createElement('span');
      chip.className = 'move-chip';
      chip.textContent = `${moveNum}. ${whiteMove}${blackMove}`;
      moveHistoryEl.appendChild(chip);
    }
    moveHistoryEl.scrollTop = moveHistoryEl.scrollHeight;
  }

  function renderBoard() {
    boardEl.innerHTML = '';
    const whiteInCheck = isInCheck(boardState, 'w');
    const blackInCheck = isInCheck(boardState, 'b');

    for (let visualR = 0; visualR < 8; visualR++) {
      for (let visualC = 0; visualC < 8; visualC++) {
        const r = isFlipped ? 7 - visualR : visualR;
        const c = isFlipped ? 7 - visualC : visualC;

        const square = document.createElement('div');
        const isLight = (r + c) % 2 === 0;
        square.className = `square ${isLight ? 'light' : 'dark'}`;
        square.setAttribute('role', 'gridcell');
        square.setAttribute('aria-label', `${FILES[c]}${8 - r}`);

        if (selectedSquare && selectedSquare[0] === r && selectedSquare[1] === c) {
          square.classList.add('selected');
        }

        if (
          lastMove &&
          ((lastMove.from[0] === r && lastMove.from[1] === c) ||
            (lastMove.to[0] === r && lastMove.to[1] === c))
        ) {
          square.classList.add('last-move');
        }

        if (hintSquares.some(([hr, hc]) => hr === r && hc === c)) {
          square.classList.add('hint-square');
        }

        const piece = boardState[r][c];
        if ((piece === 'wk' && whiteInCheck) || (piece === 'bk' && blackInCheck)) {
          square.classList.add('king-check');
        }

        const isValidTarget = validTargets.some(([vr, vc]) => vr === r && vc === c);
        if (isValidTarget) {
          square.classList.add(piece ? 'valid-capture' : 'valid-move');
        }

        if (visualC === 0) {
          const rankLabel = document.createElement('span');
          rankLabel.className = 'coord-rank';
          rankLabel.textContent = String(8 - r);
          square.appendChild(rankLabel);
        }
        if (visualR === 7) {
          const fileLabel = document.createElement('span');
          fileLabel.className = 'coord-file';
          fileLabel.textContent = FILES[c];
          square.appendChild(fileLabel);
        }

        if (piece) {
          const img = document.createElement('img');
          img.src = `images/pieces/${piece}.svg`;
          img.alt = `${piece[0] === 'w' ? 'White' : 'Black'} ${piece[1]}`;
          img.className = 'piece-img';
          square.appendChild(img);
        }

        square.addEventListener('click', () => handleSquareClick(r, c));
        boardEl.appendChild(square);
      }
    }
  }

  function executeMove(fromR, fromC, toR, toC) {
    const movingPiece = boardState[fromR][fromC];
    const capturedPiece = boardState[toR][toC];

    boardState = simulateMove(boardState, fromR, fromC, toR, toC);
    lastMove = { from: [fromR, fromC], to: [toR, toC] };
    selectedSquare = null;
    validTargets = [];

    const nextTurn = currentTurn === 'w' ? 'b' : 'w';
    const nextLegalMoves = getAllLegalMoves(boardState, nextTurn);
    const opponentInCheck = isInCheck(boardState, nextTurn);

    let suffix = '';
    if (nextLegalMoves.length === 0) {
      suffix = opponentInCheck ? '#' : '';
    } else if (opponentInCheck) {
      suffix = '+';
    }

    const notation = formatMoveNotation(movingPiece, fromR, fromC, toR, toC, capturedPiece, suffix);
    moveHistory.push(notation);
    currentTurn = nextTurn;

    startClockIfNeeded();

    // Check Checkmate or Stalemate
    if (nextLegalMoves.length === 0) {
      isGameOver = true;
      stopClock();
      if (opponentInCheck) {
        const winner = nextTurn === 'b' ? 'White' : 'Black';
        turnTextEl.textContent = `Checkmate — ${winner} Wins!`;
        boardCaptionEl.textContent = `Checkmate! ${winner} won in ${Math.ceil(moveHistory.length / 2)} moves.`;
        showToast('Checkmate!', `${winner} wins the match!`);
      } else {
        turnTextEl.textContent = 'Stalemate — Draw!';
        boardCaptionEl.textContent = 'The game ended in a stalemate draw.';
        showToast('Game Drawn', 'Match ended by stalemate.');
      }
      updateSidebarUI();
      updateClockDisplay();
      renderBoard();
      return;
    }

    // Special puzzle toast
    if (currentPreset === 'puzzle' && notation.startsWith('Qxf7')) {
      showToast('Great Tactic!', '1. Qxf7+ forces 1... Kh8, setting up 2. Qxe8#!');
    }

    updateSidebarUI();
    updateClockDisplay();
    renderBoard();

    // Trigger Bot response if it's Black's turn in Bot mode
    if (gameMode === 'bot' && currentTurn === 'b' && !isGameOver) {
      scheduleBotMove();
    }
  }

  function scheduleBotMove() {
    if (botTimerId) clearTimeout(botTimerId);
    isBotThinking = true;
    updateSidebarUI();

    botTimerId = setTimeout(() => {
      isBotThinking = false;
      if (isGameOver || gameMode !== 'bot' || currentTurn !== 'b') return;

      const botMove = chooseBotMove();
      if (botMove) {
        executeMove(botMove.fromR, botMove.fromC, botMove.toR, botMove.toC);
      }
    }, 450);
  }

  function handleSquareClick(r, c) {
    if (isGameOver || isBotThinking) return;
    if (gameMode === 'bot' && currentTurn === 'b') return;

    hintSquares = [];
    const clickedPiece = boardState[r][c];

    const isTarget = validTargets.some(([vr, vc]) => vr === r && vc === c);
    if (selectedSquare && isTarget) {
      executeMove(selectedSquare[0], selectedSquare[1], r, c);
      return;
    }

    if (clickedPiece && clickedPiece[0] === currentTurn) {
      selectedSquare = [r, c];
      validTargets = getLegalMoves(boardState, r, c);
    } else {
      selectedSquare = null;
      validTargets = [];
    }

    renderBoard();
  }

  function loadPreset(presetKey, customSeconds = matchSeconds) {
    const preset = PRESETS[presetKey];
    if (!preset) return;

    if (botTimerId) clearTimeout(botTimerId);
    stopClock();

    currentPreset = presetKey;
    boardState = cloneBoard(preset.board);
    currentTurn = preset.turn;
    selectedSquare = null;
    validTargets = [];
    lastMove = null;
    hintSquares = [];
    moveHistory = [];
    isBotThinking = false;
    isGameOver = false;

    matchSeconds = customSeconds;
    whiteClockSec = customSeconds;
    blackClockSec = customSeconds;

    boardCaptionEl.textContent =
      gameMode === 'bot' && presetKey === 'standard'
        ? `Playing vs ${BOT_PROFILES[botDifficulty].name} (${BOT_PROFILES[botDifficulty].rating}). Make your first move!`
        : preset.caption;

    presetBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.preset === presetKey);
    });

    updateOpponentHeader();
    updateSidebarUI();
    updateClockDisplay();
    renderBoard();
  }

  function setGameMode(mode) {
    gameMode = mode;
    modeBotBtn.classList.toggle('active', mode === 'bot');
    modeLocalBtn.classList.toggle('active', mode === 'local');
    botDifficultyRow.hidden = mode !== 'bot';
    updateOpponentHeader();

    if (mode === 'bot' && currentTurn === 'b' && !isGameOver) {
      scheduleBotMove();
    }
  }

  function setBotDifficulty(diff) {
    if (!BOT_PROFILES[diff]) return;
    botDifficulty = diff;
    diffBtns.forEach((btn) => btn.classList.toggle('active', btn.dataset.difficulty === diff));
    document.querySelectorAll('.modal-diff-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.difficulty === diff);
    });
    updateOpponentHeader();
  }

  modeBotBtn.addEventListener('click', () => {
    setGameMode('bot');
    loadPreset(currentPreset);
    showToast('Bot Mode Active', `Now playing against ${BOT_PROFILES[botDifficulty].name} (${BOT_PROFILES[botDifficulty].rating}).`);
  });

  modeLocalBtn.addEventListener('click', () => {
    setGameMode('local');
    loadPreset(currentPreset);
    showToast('2-Player Mode', 'Control both White and Black pieces locally on this board.');
  });

  diffBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setBotDifficulty(btn.dataset.difficulty);
      loadPreset(currentPreset);
      const profile = BOT_PROFILES[botDifficulty];
      showToast('Bot Strength Updated', `Matched against ${profile.name} (${profile.rating}).`);
    });
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      loadPreset(btn.dataset.preset);
      showToast('Board Updated', `Loaded "${btn.textContent}" position.`);
    });
  });

  hintBtn.addEventListener('click', () => {
    const preset = PRESETS[currentPreset];
    if (moveHistory.length === 0 && preset && preset.hint) {
      hintSquares = [preset.hint.from, preset.hint.to];
      renderBoard();
      showToast('Chess Hint', preset.hint.text);
      return;
    }

    const moves = getAllLegalMoves(boardState, currentTurn);
    if (moves.length > 0) {
      const captureMove = moves.find((m) => boardState[m.toR][m.toC]) || moves[0];
      hintSquares = [
        [captureMove.fromR, captureMove.fromC],
        [captureMove.toR, captureMove.toC],
      ];
      renderBoard();
      showToast(
        'Suggested Move',
        `Try moving from ${FILES[captureMove.fromC]}${8 - captureMove.fromR} to ${FILES[captureMove.toC]}${8 - captureMove.toR}.`
      );
    }
  });

  flipBoardBtn.addEventListener('click', () => {
    isFlipped = !isFlipped;
    renderBoard();
    showToast('Board Flipped', isFlipped ? 'Viewing from Black’s perspective.' : 'Viewing from White’s perspective.');
  });

  resetBoardBtn.addEventListener('click', () => {
    loadPreset(currentPreset);
    showToast('New Match Started', 'Board and clocks have been reset.');
  });

  // Initialize starting chessboard in Bot mode
  loadPreset('standard', 600);

  /* -------------------------------------------------------
     5. MODALS (PLAY MATCHMAKING & AUTH SIGN UP / LOG IN)
     ------------------------------------------------------- */
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const playModalPanel = document.getElementById('playModalPanel');
  const authModalPanel = document.getElementById('authModalPanel');

  const timeOptions = document.querySelectorAll('.time-option');
  const modalDiffBtns = document.querySelectorAll('.modal-diff-btn');
  const confirmPlayBtn = document.getElementById('confirmPlayBtn');
  let selectedTimeControl = '3 | 2 Blitz';
  let selectedSeconds = 180;

  const authTabs = document.querySelectorAll('.auth-tab');
  const authHeading = document.getElementById('authHeading');
  const authSubtext = document.getElementById('authSubtext');
  const usernameField = document.getElementById('usernameField');
  const usernameInput = document.getElementById('usernameInput');
  const emailInput = document.getElementById('emailInput');
  const passwordInput = document.getElementById('passwordInput');
  const authError = document.getElementById('authError');
  const authSubmitBtn = document.getElementById('authSubmitBtn');
  const authForm = document.getElementById('authForm');
  let authMode = 'signup';

  function setAuthMode(mode) {
    authMode = mode;
    authError.textContent = '';

    authTabs.forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.authTab === mode);
    });

    if (mode === 'signup') {
      usernameField.style.display = 'flex';
      authHeading.textContent = 'Create Your Free Account';
      authSubtext.textContent = 'Join millions of players and track your chess rating.';
      authSubmitBtn.textContent = 'Sign Up Free';
    } else {
      usernameField.style.display = 'none';
      authHeading.textContent = 'Welcome Back!';
      authSubtext.textContent = 'Log in to continue your games and daily puzzles.';
      authSubmitBtn.textContent = 'Log In';
    }
  }

  function openModal(type, mode = 'signup') {
    playModalPanel.hidden = type !== 'play';
    authModalPanel.hidden = type !== 'auth';

    if (type === 'auth') {
      setAuthMode(mode);
    }

    modalBackdrop.hidden = false;
    modalBackdrop.setAttribute('aria-hidden', 'false');
    closeMobileMenu();
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-modal-open]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const type = trigger.dataset.modalOpen;
      const mode = trigger.dataset.authMode || 'signup';
      openModal(type, mode);
    });
  });

  modalCloseBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (event) => {
    if (event.target === modalBackdrop) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modalBackdrop.hidden) closeModal();
  });

  timeOptions.forEach((option) => {
    option.addEventListener('click', () => {
      timeOptions.forEach((btn) => btn.classList.remove('active'));
      option.classList.add('active');
      selectedTimeControl = option.dataset.control;
      selectedSeconds = Number(option.dataset.seconds) || 600;
    });
  });

  modalDiffBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setBotDifficulty(btn.dataset.difficulty);
    });
  });

  function launchBotMatch(seconds, label) {
    setGameMode('bot');
    loadPreset('standard', seconds);
    const profile = BOT_PROFILES[botDifficulty];
    boardCaptionEl.textContent = `${label} match active vs ${profile.name} (${profile.rating}). Your move!`;
    document.getElementById('board-preview').scrollIntoView({ behavior: 'smooth' });
    showToast(
      'Live Match Started!',
      `Playing ${label} vs ${profile.name} (${profile.rating}). Make your first move on the board!`
    );
  }

  confirmPlayBtn.addEventListener('click', () => {
    closeModal();
    launchBotMatch(selectedSeconds, selectedTimeControl);
  });

  authTabs.forEach((tab) => {
    tab.addEventListener('click', () => setAuthMode(tab.dataset.authTab));
  });

  authForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (authMode === 'signup' && username.length < 3) {
      authError.textContent = 'Please enter a username with at least 3 characters.';
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      authError.textContent = 'Please enter a valid email address.';
      return;
    }
    if (password.length < 6) {
      authError.textContent = 'Password must be at least 6 characters long.';
      return;
    }

    authError.textContent = '';
    closeModal();
    authForm.reset();

    if (authMode === 'signup') {
      showToast('Account Created!', `Welcome to the board, ${username}! Ready to play your first game.`);
    } else {
      showToast('Logged In', `Welcome back (${email})! Your rating and puzzles are ready.`);
    }
  });

  /* -------------------------------------------------------
     6. HERO BOT BUTTON, QUICK FORMAT PILLS, FEATURES, CTA & FOOTER
     ------------------------------------------------------- */
  document.getElementById('heroBotBtn').addEventListener('click', () => {
    launchBotMatch(600, 'Bot Challenge');
  });

  document.querySelectorAll('.format-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const chosen = pill.dataset.time;
      const secs = chosen.includes('1 min') ? 60 : chosen.includes('3 min') ? 180 : 600;
      launchBotMatch(secs, chosen);
    });
  });

  document.querySelectorAll('.feature-link').forEach((btn) => {
    btn.addEventListener('click', () => {
      const featureName = btn.dataset.feature;
      if (featureName === 'Puzzles') {
        setGameMode('bot');
        loadPreset('puzzle');
        document.getElementById('board-preview').scrollIntoView({ behavior: 'smooth' });
        showToast('Daily Puzzle Loaded', 'Solve White’s Mate-in-2 right on the preview board!');
      } else if (featureName === 'Play Online') {
        openModal('play');
      } else {
        showToast(featureName, `${featureName} section selected! Create a free account to unlock full progress tracking.`);
      }
    });
  });

  document.querySelectorAll('.skill-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.skill-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      const skill = chip.dataset.skill;
      if (skill === 'Beginner') setBotDifficulty('easy');
      if (skill === 'Intermediate') setBotDifficulty('medium');
      if (skill === 'Advanced') setBotDifficulty('hard');
      showToast('Skill Level Set', `Tailored recommendations and Bot strength set for ${skill} players.`);
    });
  });

  document.querySelectorAll('[data-social]').forEach((icon) => {
    icon.addEventListener('click', (event) => {
      event.preventDefault();
      showToast('Social Community', `Opening our ${icon.dataset.social} chess community channel!`);
    });
  });

  document.querySelectorAll('[data-footer-link]').forEach((link) => {
    link.addEventListener('click', () => {
      showToast('Navigation', `Navigated to ${link.dataset.footerLink}.`);
    });
  });
});
