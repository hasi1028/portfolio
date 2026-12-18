import GameControl from '/assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '/assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import Barrier from '/assets/js/GameEnginev1.1/essentials/Barrier.js';
import PlayerPlatformer from '/assets/js/GameEnginev1.1/essentials/PlayerPlatformer.js';
import PlatformChallenge from '/assets/js/GameEnginev1.1/essentials/PlatformChallenge.js';

class GameLevelPlatform {
  static displayName = "Reach for the Sleigh!";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: {
          name: "Winterhouse",
          src: "https://res.cloudinary.com/dtz0urit6/image/upload/q_auto:best,f_jpg/cloudinary-tools-uploads/h73em0pu7womy6y64xct"
        }
      },
      {
        class: Barrier,
        data: { id: "floor", x: 0, y: 0.92, width: 1, height: 0.08, visible: false }
      },
      {
        class: Barrier,
        data: {
          id: "platform-1",
          x: 0.3,
          y: 0.7,
          width: 0.2,
          height: 0.05,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: PlayerPlatformer,
        data: {
          id: "player",
          name: "Santa",
          src: path + "/images/projects/gamebuilder/templates/platform/sprites/santa.png",
          SCALE_FACTOR: 8,
          STEP_FACTOR: 1200,
          ANIMATION_RATE: 20,
          INIT_POSITION: { x: 0.1, y: 0.5 },
          pixels: { width: 384, height: 192 },
          orientation: { rows: 2, columns: 4 },
          down: { row: 0, start: 0, columns: 1 },
          left: { row: 1, start: 0, columns: 4 },
          right: { row: 0, start: 0, columns: 4 },
          hitbox: { widthPercentage: 0.2, heightPercentage: 0.2 },
          keypress: { up: 87, left: 65, down: 83, right: 68 },
          gravityAcceleration: 0.5,
          jumpVelocity: 15
        }
      },
      {
        class: PlatformChallenge,
        data: {
          coins: [
            {
              src: path + "/images/projects/gamebuilder/templates/platform/obstacles/coin.png",
              x: 0.9,
              y: 0.8,
              pixels: { width: 400, height: 300 },
              size: 0.06
            },
            {
              src: path + "/images/projects/gamebuilder/templates/platform/obstacles/coin.png",
              x: 0.2,
              y: 0.4,
              pixels: { width: 400, height: 300 },
              size: 0.06
            }
          ],
          enemies: [
            {
              src: path + "/images/projects/gamebuilder/templates/platform/sprites/snowman.png",
              x: 0.6,
              y: 0.8,
              pixels: { width: 308, height: 327 },
              name: "Enemy",
              size: 0.12,
              patrol: 0.08
            }
          ]
        }
      }
    ];
  }
}

export const gameLevelClasses = [GameLevelPlatform];
export { GameControl };
