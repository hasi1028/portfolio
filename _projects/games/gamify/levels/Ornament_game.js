import GameControl from '@assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '@assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import Clicker from '@assets/js/GameEnginev1.1/essentials/Clicker.js';

const ORNAMENT_POSITIONS = [
  { x: 0.30, y: 0.32 },
  { x: 0.37, y: 0.42 },
  { x: 0.25, y: 0.50 },
  { x: 0.41, y: 0.55 },
  { x: 0.32, y: 0.63 },
  { x: 0.22, y: 0.70 },
  { x: 0.43, y: 0.72 },
  { x: 0.34, y: 0.78 },
];

const ORNAMENT_PALETTE = ['#e53935', '#fdd835', '#1e88e5', '#fb8c00', '#8e24aa', '#00acc1'];

function drawTreeSceneCanvas(width, height, positions, decorated) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Winter sky backdrop
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#0f2027');
  sky.addColorStop(0.65, '#203a43');
  sky.addColorStop(1, '#2c5364');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  // Snow ground
  ctx.fillStyle = '#e8eef5';
  ctx.fillRect(0, Math.round(height * 0.84), width, Math.round(height * 0.16));

  const centerX = Math.round(width * 0.34);
  const baseY = Math.round(height * 0.85);

  // Tree trunk
  ctx.fillStyle = '#5c3a21';
  ctx.fillRect(centerX - 28, baseY - 65, 56, 70);

  // Plain evergreen tiers
  const tiers = [
    { topY: height * 0.50, bottomY: height * 0.82, halfW: width * 0.21, color: '#1b5e20' },
    { topY: height * 0.34, bottomY: height * 0.63, halfW: width * 0.165, color: '#226f27' },
    { topY: height * 0.19, bottomY: height * 0.45, halfW: width * 0.12, color: '#2e7d32' },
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

  // Only draw ornaments onto the background once the level is completed
  if (decorated) {
    // Star topper
    ctx.beginPath();
    ctx.arc(centerX, Math.round(height * 0.17), 12, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd54f';
    ctx.fill();

    positions.forEach((pos, idx) => {
      const ox = Math.round(width * pos.x) + 35;
      const oy = Math.round(height * pos.y) + 35;
      const color = ORNAMENT_PALETTE[idx % ORNAMENT_PALETTE.length];

      ctx.beginPath();
      ctx.arc(ox, oy, 13, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#fff8e1';
      ctx.stroke();
    });
  }

  return canvas;
}

function createTreeDataUrl(width, height, positions, decorated) {
  const canvas = drawTreeSceneCanvas(width, height, positions, decorated);
  return canvas ? canvas.toDataURL('image/png') : '';
}

function createOrnamentDataUrl(color = '#e53935') {
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = 70;
  canvas.height = 70;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Cap
  ctx.fillStyle = '#ffd54f';
  ctx.fillRect(29, 8, 12, 8);

  // Ornament ball
  ctx.beginPath();
  ctx.arc(35, 39, 22, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#fff8e1';
  ctx.stroke();

  // Highlight
  ctx.beginPath();
  ctx.arc(28, 32, 6, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.fill();

  return canvas.toDataURL('image/png');
}

function applyFullTreeBackground(bgInstance, fullTreeUrl, fullTreeCanvas) {
  if (!bgInstance) return;

  if (bgInstance.data) {
    bgInstance.data.src = fullTreeUrl;
  }
  if ('src' in bgInstance) {
    bgInstance.src = fullTreeUrl;
  }

  if (fullTreeCanvas) {
    const img = new Image();
    img.onload = () => {
      if (bgInstance.spriteSheet instanceof HTMLImageElement) {
        bgInstance.spriteSheet.src = fullTreeUrl;
      } else if (bgInstance.spriteSheet) {
        bgInstance.spriteSheet = img;
      }
      if (bgInstance.image instanceof HTMLImageElement) {
        bgInstance.image.src = fullTreeUrl;
      } else if (bgInstance.image) {
        bgInstance.image = img;
      }
      if (bgInstance.img instanceof HTMLImageElement) {
        bgInstance.img.src = fullTreeUrl;
      }
      if (typeof bgInstance.draw === 'function') {
        bgInstance.draw();
      }
    };
    img.src = fullTreeUrl;
  }
}

class GameLevelChristmasTree {
  static displayName = "Fix the Christmas Tree!";

  constructor(gameEnv) {
    const width = gameEnv?.innerWidth || 1038;
    const height = gameEnv?.innerHeight || 580;

    const plainTreeUrl = createTreeDataUrl(width, height, ORNAMENT_POSITIONS, false);
    const fullTreeUrl = createTreeDataUrl(width, height, ORNAMENT_POSITIONS, true);
    const fullTreeCanvas = drawTreeSceneCanvas(width, height, ORNAMENT_POSITIONS, true);

    const totalOrnaments = ORNAMENT_POSITIONS.length;
    let caughtCount = 0;
    let backgroundRef = null;

    const ornaments = ORNAMENT_POSITIONS.map((pos, index) => {
      const ornamentSrc = createOrnamentDataUrl(ORNAMENT_PALETTE[index % ORNAMENT_PALETTE.length]);

      return {
        class: Clicker,
        data: {
          id: `ornament-${index + 1}`,
          greeting: "Caught an ornament!",
          src: ornamentSrc,
          drawCounter: false,
          SCALE_FACTOR: 12,
          STEP_FACTOR: 1000,
          ANIMATION_RATE: 50,
          pixels: { height: 70, width: 70 },
          orientation: { rows: 1, columns: 1 },
          down: { row: 0, start: 0, columns: 1 },
          INIT_POSITION: {
            x: Math.round(width * pos.x),
            y: Math.round(height * pos.y),
          },
          interact: function (_clicks, _id, clickerInstance) {
            if (!clickerInstance || clickerInstance.visible === false) {
              return;
            }

            clickerInstance.visible = false;
            clickerInstance.drawCounter = false;
            caughtCount += 1;

            if (caughtCount >= totalOrnaments) {
              applyFullTreeBackground(backgroundRef, fullTreeUrl, fullTreeCanvas);
              setTimeout(() => {
                alert("You caught all the rogue ornaments and decorated the tree! GOOD JOB!");
              }, 50);
            }
          },
        },
      };
    });

    this.classes = [
      {
        class: GameEnvBackground,
        data: {
          name: 'tree',
          src: plainTreeUrl,
          greeting:
            "Oh no! The Christmas tree is plain! Click all the ornaments to put them on the tree.",
          pixels: { height, width },
          update: function () {
            if (!backgroundRef && this) {
              backgroundRef = this;
            }
          },
        },
      },
      ...ornaments,
    ];
  }
}

export const gameLevelClasses = [GameLevelChristmasTree];
export { GameLevelChristmasTree, GameControl };
export default GameLevelChristmasTree;