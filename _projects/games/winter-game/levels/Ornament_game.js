import GameControl from '@assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '@assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import ClickerGame from '@assets/js/GameEnginev1.1/essentials/ClickerGame.js';

class GameLevelClicker {
  static displayName = "Build A Christmas Tree!";

  constructor(gameEnv) {
    const path = gameEnv?.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: { name: "Background", color: "#040273", path }
      },
      {
        class: ClickerGame,
        data: {
          target: {
            name: "Ornament",
            src: "https://static.vecteezy.com/system/resources/thumbnails/047/830/185/small_2x/elegant-watercolor-christmas-ornament-with-golden-ribbon-perfect-for-holiday-decorations-and-festive-designs-png.png",
            onClick: function(element) {
              if (element && element.style) {
                element.style.display = "none";
              }
            }
          },
          targetCount: 15,
          targetSpeed: 0.9,
          goalScore: 15,
          winMessage: "You caught all the rouge ornaments! GOOD JOB! ",
          powerUps: []
        }
      }
    ];
  }
}

export default GameLevelClicker;
export const gameLevelClasses = [GameLevelClicker];
export { GameControl };
