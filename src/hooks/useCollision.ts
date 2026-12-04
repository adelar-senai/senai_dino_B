import { useEffect, useRef, useState } from "react";
import { Animated } from "react-native";
import { GAME_CONFIG } from "@/constants/gameConfig";

type ObstacleData = {
  id: number;
  x: number;
  count: number;
};

export default function useCollision(
  obstacles: ObstacleData[],
  dinoBottom: Animated.Value,
) {
  const dinoLeft = GAME_CONFIG.dino.left;
  const dinoRight = GAME_CONFIG.dino.width + dinoLeft;

  const dinoY = useRef(GAME_CONFIG.dino.initialBottom);
  const [collision, setCollision] = useState(false);

  useEffect(() => {
    const listenerId = dinoBottom.addListener(({ value }) => {
      dinoY.current = value;
    });

    return () => {
      dinoBottom.removeListener(listenerId);
    };
  }, [dinoBottom]);

  useEffect(() => {
    const dinoTop = dinoY.current + GAME_CONFIG.dino.height;

    const isColliding = obstacles.some((obstacle) => {
      const cactoLeft = obstacle.x;
      const cactoWidth = obstacle.count * GAME_CONFIG.obstacle.width * 0.70;
      const cactoRight = cactoLeft + cactoWidth;

      const cactoBottom = GAME_CONFIG.groundBottom;
      const cactoTop = cactoBottom + GAME_CONFIG.obstacle.height * 0.70;

      const horizontalCollision =
        dinoLeft < cactoRight && dinoRight > cactoLeft;

      const verticalCollision =
        dinoY.current < cactoTop && dinoTop > cactoBottom;

      return horizontalCollision && verticalCollision;
    });

    if (isColliding) {
      setCollision(true);
    }
  }, [obstacles]);

  function resetCollision() {
    setCollision(false);
  }

  return { collision, resetCollision };
}
