import GameControl from '@assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '@assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import Clicker from '@assets/js/GameEnginev1.1/essentials/Clicker.js';

const ORNAMENT_SRC =
  "https://static.vecteezy.com/system/resources/thumbnails/047/830/185/small_2x/elegant-watercolor-christmas-ornament-with-golden-ribbon-perfect-for-holiday-decorations-and-festive-designs-png.png";

class GameLevelChristmasTree {
  static displayName = "Fix the Christmas Tree!";

  constructor(gameEnv) {
    const path = gameEnv?.path || '';
    const cleanPath = path.endsWith('/') ? path.slice(0, -1) : path;
    const treeBackgroundSrc = `${cleanPath}/assets/images/christmas-tree.png`;

    const ornamentPositions = [
      { x: 0.30, y: 0.32 },
      { x: 0.37, y: 0.42 },
      { x: 0.25, y: 0.50 },
      { x: 0.41, y: 0.55 },
      { x: 0.32, y: 0.63 },
      { x: 0.22, y: 0.70 },
      { x: 0.43, y: 0.72 },
      { x: 0.34, y: 0.78 },
    ];

    const totalOrnaments = ornamentPositions.length;
    let caughtCount = 0;

    const width = gameEnv?.innerWidth || 1038;
    const height = gameEnv?.innerHeight || 580;

    const ornaments = ornamentPositions.map((pos, index) => ({
      class: Clicker,
      data: {
        id: `ornament-${index + 1}`,
        greeting: "Caught an ornament!",
        src: ORNAMENT_SRC,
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
            alert("You caught all the rogue ornaments! GOOD JOB!");
          }
        },
      },
    }));

    this.classes = [
      {
        class: GameEnvBackground,
        data: {
          name: 'tree',
          src: treeBackgroundSrc,
          greeting:
            "Oh no! The Christmas tree is missing ornaments! Can you help me find them? Tap all the ornaments to catch them.",
          pixels: { height: 580, width: 1038 },
        },
      },
      ...ornaments,
    ];
  }
}

export const gameLevelClasses = [GameLevelChristmasTree];
export { GameLevelChristmasTree, GameControl };
export default GameLevelChristmasTree;