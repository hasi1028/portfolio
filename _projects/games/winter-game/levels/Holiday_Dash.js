import GameControl from '@assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '@assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import PlayerDriver from '@assets/js/GameEnginev1.1/essentials/PlayerDriver.js';
import LapRace from '@assets/js/GameEnginev1.1/essentials/LapRace.js';
import Character from '@assets/js/GameEnginev1.1/essentials/Character.js';

class GameLevelRacing {
  static displayName = "Holiday Dash!";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: {
          name: "Winter Track",
          src: "https://res.cloudinary.com/dtz0urit6/image/upload/q_auto:best,f_jpg/cloudinary-tools-uploads/ygoyqsfkkyt1y6ii8fak"
        }
      },
      {
        class: PlayerDriver,
        data: {
          id: "car-1",
          name: "Blue Car",
          src: path + "/images/projects/winter-game/racing/Directions_blue_car.png",
          SCALE_FACTOR: 10,
          STEP_FACTOR: 1100,
          heading: Math.PI / 2,
          rotateWithHeading: true,
          INIT_POSITION: { x: 0.44, y: 0.775 },
          pixels: { width: 1536, height: 1024 },
          orientation: { rows: 4, columns: 4 },
          up: { row: 3, start: 0, columns: 1 },
          hitbox: { widthPercentage: 0.55, heightPercentage: 0.55 },
          keypress: { up: 87, left: 65, down: 83, right: 68 },
          driverPhysics: { maxSpeed: 3, acceleration: 0.7 }
        }
      },
      {
        class: PlayerDriver,
        data: {
          id: "car-2",
          name: "Red Car",
          src: path + "/images/projects/winter-game/racing/Directions_red_car.png",
          SCALE_FACTOR: 10,
          STEP_FACTOR: 1100,
          heading: Math.PI / 2,
          rotateWithHeading: true,
          INIT_POSITION: { x: 0.44, y: 0.8250000000000001 },
          pixels: { width: 1536, height: 1024 },
          orientation: { rows: 4, columns: 4 },
          up: { row: 3, start: 0, columns: 1 },
          hitbox: { widthPercentage: 0.55, heightPercentage: 0.55 },
          keypress: { up: 38, left: 37, down: 40, right: 39 },
          driverPhysics: { maxSpeed: 3, acceleration: 0.7 }
        }
      },
      {
        class: Character,
        data: {
          id: "obstacle-1",
          src: path + "/images/projects/winter-game/racing/BoxObstacle.png",
          SCALE_FACTOR: 10,
          INIT_POSITION: { x: 0.8, y: 0.5 },
          pixels: { width: 676, height: 369 },
          orientation: { rows: 1, columns: 1 },
          hitbox: { widthPercentage: 0.5, heightPercentage: 0.5 }
        }
      },
      {
        class: LapRace,
        data: {
          totalLaps: 2,
          finishLine: { x: 0.5, top: 0.764, bottom: 0.864 },
          checkpoint: { x: 0.5, top: 0.21, bottom: 0.28 },
          winMessage: "Wow! You won the Holiday Dash! Congrats!"
        }
      }
    ];
  }
}

export default GameLevelRacing;
export const gameLevelClasses = [GameLevelRacing];
export { GameControl };
