import GameControl from '/assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '/assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import ClickerGame from '/assets/js/GameEnginev1.1/essentials/ClickerGame.js';

const START_BG = "https://th.bing.com/th/id/OIG3.snj0Wa7Torrh2o3JLVeZ?pid=ImgGn";
const END_BG = "https://th.bing.com/th/id/OIG4.gAvKzRo_sFkyufJ5HVdG?pid=ImgGn";
const ORNAMENT_SRC =
  "https://static.vecteezy.com/system/resources/thumbnails/047/830/185/small_2x/elegant-watercolor-christmas-ornament-with-golden-ribbon-perfect-for-holiday-decorations-and-festive-designs-png.png";

function getGameHost() {
  if (typeof document === 'undefined') return null;
  const canvas = Array.from(document.querySelectorAll('canvas')).find((c) => c.width >= 300);
  return canvas?.parentElement || document.body;
}

function showBanner(msg) {
  const host = getGameHost();
  if (!host || typeof window === 'undefined') return;
  if (window.getComputedStyle(host).position === 'static') {
    host.style.position = 'relative';
  }
  const prev = host.querySelector('[data-win-banner="1"]');
  if (prev) prev.remove();

  const div = document.createElement('div');
  div.setAttribute('data-win-banner', '1');
  div.textContent = msg;
  div.style.cssText =
    'position:absolute;top:16px;left:50%;transform:translateX(-50%);z-index:25;' +
    'padding:10px 18px;border-radius:8px;background:#102a1c;color:#fff8e1;' +
    'border:2px solid #ffd54f;font-weight:700;pointer-events:none;';
  host.appendChild(div);
}

class GameLevelClicker {
  static displayName = "Build A Christmas Tree!";

  constructor(gameEnv) {
    const path = gameEnv?.path;
    const goalScore = 15;
    const winMessage = "You caught all the rouge ornaments! GOOD JOB! ";
    let caught = 0;

    const drift =
      typeof window !== 'undefined'
        ? window.setInterval(() => {
            const host = getGameHost();
            if (!host) return;
            const maxX = Math.max(60, host.clientWidth - 70);
            const maxY = Math.max(60, host.clientHeight - 70);

            host.querySelectorAll('img').forEach((img) => {
              if (img.src === ORNAMENT_SRC && img.style.display !== 'none') {
                const curX = parseFloat(img.style.left);
                const curY = parseFloat(img.style.top);
                const x = Number.isFinite(curX) ? curX : Math.random() * maxX;
                const y = Number.isFinite(curY) ? curY : Math.random() * maxY;
                img.style.position = 'absolute';
                img.style.left = `${Math.min(maxX, Math.max(0, x + (Math.random() - 0.5) * 24))}px`;
                img.style.top = `${Math.min(maxY, Math.max(0, y + (Math.random() - 0.5) * 24))}px`;
              }
            });
          }, 120)
        : null;

    this.classes = [
      {
        class: GameEnvBackground,
        data: { name: "Background", color: "#040273", src: START_BG, path }
      },
      {
        class: ClickerGame,
        data: {
          target: {
            name: "Ornament",
            src: ORNAMENT_SRC,
            onClick: function(element) {
              if (element && element.style) {
                element.style.display = "none";
              }
              caught += 1;
              if (caught >= goalScore) {
                if (drift && typeof window !== 'undefined') {
                  window.clearInterval(drift);
                }
                if (typeof document !== 'undefined') {
                  document.querySelectorAll('img').forEach((img) => {
                    if (img.src === START_BG) img.src = END_BG;
                  });
                }
                showBanner(winMessage);
              }
            }
          },
          targetCount: 15,
          targetSpeed: 0.9,
          goalScore,
          winMessage: "",
          powerUps: []
        }
      }
    ];
  }
}

export const gameLevelClasses = [GameLevelClicker];
export { GameControl };