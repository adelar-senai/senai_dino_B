import { useEffect, useState } from "react";
import { GAME_CONFIG } from "../constants/gameConfig";

type ObstacleData = {
  id: number;
  x: number;
  count: number;
};

export default function useObstacles(gameStarted: boolean, score: number) {
  const [obstacles, setObstacles] = useState<ObstacleData[]>([
    { id: 1, x: 1000, count: 1 },
    { id: 2, x: 1500, count: 3 },
    { id: 3, x: 2000, count: 2 },
  ]);

  const initialObstacles: ObstacleData[] = [
    { id: 1, x: 1000, count: 1 },
    { id: 2, x: 1500, count: 3 },
    { id: 3, x: 2000, count: 2 },
  ];

  const speed = GAME_CONFIG.obstacle.speed + score * 0.01;

  const resetObstacles = () => {
    setObstacles(initialObstacles);
  };

  const moveObstacles = () => {
    setObstacles((prevObstacles) => {
      const rightMostObstacle = Math.max(
        ...prevObstacles.map(
          (obstacle) =>
            obstacle.x + obstacle.count * GAME_CONFIG.obstacle.width,
        ),
      );

      return prevObstacles.map((obstacle) => {
        const newX = obstacle.x - speed;

        if (newX + obstacle.count * GAME_CONFIG.obstacle.width <= 0) {
          const randomCount =
            Math.floor(Math.random() * GAME_CONFIG.obstacle.maxCount) + 1;

          const dynamicMinGap = GAME_CONFIG.obstacle.minGap + score * 0.8;
          const dynamicMaxGap = GAME_CONFIG.obstacle.maxGap + score * 1.2;
          const randomGap =
            Math.floor(Math.random() * (dynamicMaxGap - dynamicMinGap)) +
            dynamicMinGap;

          return {
            ...obstacle,
            x: rightMostObstacle + randomGap,
            count: randomCount,
          };
        }

        return {
          ...obstacle,
          x: newX,
        };
      });
    });
  };

  useEffect(() => {
    if (!gameStarted) return;

    const interval = setInterval(moveObstacles, GAME_CONFIG.obstacle.interval);

    return () => clearInterval(interval);
  }, [gameStarted, speed]);

  return {
    obstacles,
    resetObstacles,
  };
}
