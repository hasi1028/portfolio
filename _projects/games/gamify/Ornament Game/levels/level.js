import GameControl from '/assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '/assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import ClickerGame from '/assets/js/GameEnginev1.1/essentials/ClickerGame.js';

class GameLevelClicker {
  static displayName = "Build A Christmas Tree!";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: { name: "Background", color: "#b1d29d" }
      },
      {
        class: ClickerGame,
        data: {
          target: { name: "Ornament", src: path + "/_projects/games/gamify/Ornament Game/images/ornament.jpg" },
          targetCount: 4,
          targetSpeed: 0.7,
          goalScore: 20,
          winMessage: "WOW! YOU BUILT A CHRISTMAS TREE!",
          powerUps: []
        }
      }
    ];
  }
}

export const gameLevelClasses = [GameLevelClicker];
export { GameControl };
