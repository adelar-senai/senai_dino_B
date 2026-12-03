
import { GAME_CONFIG } from "../src/constants/gameConfig";

describe("Configurações do jogo", () => {

  test("deve possuir configurações do dinossauro", () => {
    expect(GAME_CONFIG.dino.width).toBe(40);
    expect(GAME_CONFIG.dino.height).toBe(40);
    expect(GAME_CONFIG.dino.jumpHeight).toBe(500);
  });

  test("deve possuir configurações dos obstáculos", () => {
    expect(GAME_CONFIG.obstacle.width).toBe(32);
    expect(GAME_CONFIG.obstacle.height).toBe(45);
    expect(GAME_CONFIG.obstacle.speed).toBe(2);
  });

  test("deve possuir no máximo 3 obstáculos", () => {
    expect(GAME_CONFIG.obstacle.maxCount).toBe(3);
  });

  test("a distância mínima deve ser menor que a máxima", () => {
    expect(GAME_CONFIG.obstacle.minGap).toBeLessThan(
      GAME_CONFIG.obstacle.maxGap
    );
  });

});
