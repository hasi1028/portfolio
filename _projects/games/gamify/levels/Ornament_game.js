import GameControl from '/assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '/assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import ClickerGame from '/assets/js/GameEnginev1.1/essentials/ClickerGame.js';

const ORNAMENT_SRC =
  "https://static.vecteezy.com/system/resources/thumbnails/047/830/185/small_2x/elegant-watercolor-christmas-ornament-with-golden-ribbon-perfect-for-holiday-decorations-and-festive-designs-png.png";

const ORNAMENT_COLORS = ['#954443', '#178c5b', '#ea98ff', '#fb8c00', '#8e24aa', '#0000ff'];

function drawTreeScene(canvas, decorated = false) {
  if (!canvas || typeof canvas.getContext !== 'function') return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = canvas.width || 1038;
  const height = canvas.height || 580;

  ctx.fillStyle = '#040273';
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#d8e6f3';
  ctx.fillRect(0, Math.round(height * 0.85), width, Math.round(height * 0.15));

  const centerX = Math.round(width * 0.5);
  const baseY = Math.round(height * 0.86);

  ctx.fillStyle = '#5c3a21';
  ctx.fillRect(centerX - 26, baseY - 60, 52, 65);

  const tiers = [
    { topY: height * 0.52, bottomY: height * 0.82, halfW: width * 0.18, color: '#1b5e20' },
    { topY: height * 0.35, bottomY: height * 0.63, halfW: width * 0.14, color: '#226f27' },
    { topY: height * 0.20, bottomY: height * 0.45, halfW: width * 0.10, color: '#2e7d32' },
  ];

  for (const tier of tiers) {
    ctx.beginPath();
    ctx.moveTo(centerX, tier.topY);
    ctx.lineTo(centerX + tier.halfW, tier.bottomY);
    ctx.lineTo(centerX - tier.halfW, tier.bottomY);
    ctx.closePath();
    ctx.fillStyle = tier.color;
    ctx.fill();
  }

  if (decorated) {
    ctx.beginPath();
    ctx.arc(centerX, Math.round(height * 0.17), 12, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd54f';
    ctx.fill();

    for (let i = 0; i < 12; i++) {
      const randAngle = (i / 12) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
      const spreadX = Math.cos(randAngle) * width * (0.04 + Math.random() * 0.08);
      const yRatio = 0.27 + (i / 12) * 0.52;
      const ox = Math.round(centerX + spreadX);
      const oy = Math.round(height * yRatio);

      ctx.beginPath();
      ctx.arc(ox, oy, 11, 0, Math.PI * 2);
      ctx.fillStyle = ORNAMENT_COLORS[i % ORNAMENT_COLORS.length];
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#fff8e1';
      ctx.stroke();
    }
  }
}

function getGameContainer() {
  if (typeof document === 'undefined') return null;
  const canvases = Array.from(document.querySelectorAll('canvas'));
  const mainCanvas =
    canvases.find((c) => c.width >= 300 && c.height >= 200) || canvases[0] || null;
  return mainCanvas ? mainCanvas.parentElement || document.body : document.body;
}

function showInGameCongratsBanner(message) {
  const host = getGameContainer();
  if (!host) return;

  const existing = host.querySelector('[data-christmas-congrats="true"]');
  if (existing) existing.remove();

  const computedPos = window.getComputedStyle(host).position;
  if (computedPos === 'static') {
    host.style.position = 'relative';
  }

  const banner = document.createElement('div');
  banner.setAttribute('data-christmas-congrats', 'true');
  banner.textContent = message;
  banner.style.position = 'absolute';
  banner.style.top = '18px';
  banner.style.left = '50%';
  banner.style.transform = 'translateX(-50%)';
  banner.style.zIndex = '25';
  banner.style.padding = '12px 22px';
  banner.style.borderRadius = '10px';
  banner.style.background = 'rgba(12, 36, 23, 0.92)';
  banner.style.color = '#fff8e1';
  banner.style.border = '2px solid #ffd54f';
  banner.style.fontFamily = 'sans-serif';
  banner.style.fontWeight = '700';
  banner.style.fontSize = '16px';
  banner.style.pointerEvents = 'none';
  banner.style.boxShadow = '0 6px 18px rgba(0, 0, 0, 0.35)';

  host.appendChild(banner);
}

class GameLevelChristmasTree {
  static displayName = "Build A Christmas Tree!";

  constructor(gameEnv) {
    const path = gameEnv?.path;
    const goalScore = 15;
    const winText = "You caught all the rouge ornaments! GOOD JOB!";
    let caught = 0;
    let completed = false;

    const canvases = typeof document !== 'undefined' ? Array.from(document.querySelectorAll('canvas')) : [];
    const gameCanvas =
      canvases.find((c) => c.width >= 300 && c.height >= 200) || canvases[0] || null;

    if (gameCanvas) {
      drawTreeScene(gameCanvas, false);
    }

    const driftTimer =
      typeof window !== 'undefined'
        ? window.setInterval(() => {
            if (completed) {
              window.clearInterval(driftTimer);
              return;
            }
            const host = getGameContainer();
            if (!host) return;
            const maxW = Math.max(120, host.clientWidth - 70);
            const maxH = Math.max(120, host.clientHeight - 70);

            host.querySelectorAll('img').forEach((img) => {
              if (img.src === ORNAMENT_SRC && img.style.display !== 'none') {
                const currentLeft = parseFloat(img.style.left);
                const currentTop = parseFloat(img.style.top);
                const baseX = Number.isFinite(currentLeft)
                  ? currentLeft
                  : Math.random() * maxW;
                const baseY = Number.isFinite(currentTop)
                  ? currentTop
                  : Math.random() * maxH;

                const stepX = (Math.random() - 0.5) * 28;
                const stepY = (Math.random() - 0.5) * 28;
                const nextX = Math.min(maxW, Math.max(0, baseX + stepX));
                const nextY = Math.min(maxH, Math.max(0, baseY + stepY));

                img.style.position = 'absolute';
                img.style.left = `${nextX}px`;
                img.style.top = `${nextY}px`;
              }
            });
          }, 120)
        : null;

    const originalAlert = typeof window !== 'undefined' ? window.alert.bind(window) : null;

    this.classes = [
      {
        class: GameEnvBackground,
        data: {
          name: "Background",
          color: "#040273",
          path,
        },
      },
      {
        class: ClickerGame,
        data: {
          target: {
            name: "Ornament",
            src: ORNAMENT_SRC,
            onClick: function (element) {
              if (element && element.style) {
                element.style.display = "none";
              }
              caught += 1;

              if (caught >= goalScore && !completed) {
                completed = true;
                if (driftTimer && typeof window !== 'undefined') {
                  window.clearInterval(driftTimer);
                }

                const targetCanvas =
                  gameCanvas ||
                  (typeof document !== 'undefined'
                    ? Array.from(document.querySelectorAll('canvas')).find(
                        (c) => c.width >= 300 && c.height >= 200
                      )
                    : null);
                drawTreeScene(targetCanvas, true);
                showInGameCongratsBanner(winText);

                if (originalAlert && typeof window !== 'undefined') {
                  window.alert = () => {};
                  window.setTimeout(() => {
                    window.alert = originalAlert;
                  }, 300);
                }
              }
            },
          },
          targetCount: 15,
          targetSpeed: 0.9,
          goalScore,
          winMessage: "",
          powerUps: [],
        },
      },
    ];
  }
}

export const gameLevelClasses = [GameLevelChristmasTree];
export { GameControl };