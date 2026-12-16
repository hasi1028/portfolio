import GameControl from '/assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '/assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import Player from '/assets/js/GameEnginev1.1/essentials/Player.js';
import Npc from '/assets/js/GameEnginev1.1/essentials/Npc.js';


class GameLevelBuilder {
  static displayName = "North Pole";

  constructor(gameEnv) {
    const path = gameEnv.path;
    const backgroundData = {
      name: "Alien Planet",
      src: "https://res.cloudinary.com/dtz0urit6/image/upload/q_auto:best,f_jpg/cloudinary-tools-uploads/zaov83wzhoab32jpjjv0"
    };
    const playerData = {
      id: "jim",
      src: path + "/images/projects/gamebuilder/sprites/ufos.png",
      SCALE_FACTOR: 5,
      STEP_FACTOR: 1000,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.5, y: 0.6 },
      orientation: { rows: 4, columns: 3 },
      down: { row: 0, start: 0, columns: 3 },
      downRight: { row: 1, start: 0, columns: 3, rotate: Math.PI / 16 },
      downLeft: { row: 2, start: 0, columns: 3, rotate: -Math.PI / 16 },
      right: { row: 1, start: 0, columns: 3 },
      left: { row: 2, start: 0, columns: 3 },
      up: { row: 3, start: 0, columns: 3 },
      upRight: { row: 1, start: 0, columns: 3, rotate: -Math.PI / 16 },
      upLeft: { row: 2, start: 0, columns: 3, rotate: Math.PI / 16 },
      hitbox: { widthPercentage: 0.45, heightPercentage: 0.2 }
    };

    const npcData1 = {
      id: "npc-1_npc_1",
      greeting: "Hello! What brings you guys to the north pole?!",
      src: path + "/images/projects/gamebuilder/sprites/chillguy.png",
      SCALE_FACTOR: 5,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.15, y: 0.65 },
      orientation: { rows: 4, columns: 3 },
      down: { row: 0, start: 0, columns: 3 },
      hitbox: { widthPercentage: 0.1, heightPercentage: 0.2 }
    };



    this.classes = [
      { class: GameEnvBackground, data: backgroundData },
      { class: Player, data: playerData },
      { class: Npc, data: npcData1 }
    ];
  }
}

export const gameLevelClasses = [GameLevelBuilder];
export { GameControl };
