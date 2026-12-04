import { GAME_CONFIG } from "@/constants/gameConfig";
import { useRef, useState, useEffect } from "react";
import { Animated, Image, useWindowDimensions } from "react-native";

type mountainData = {
  id: number;
  x: number;
};

export function useBackgroundFrontMountains(gameStarted: boolean) {

  const mountainWidth = 1774
  const [mountain, setMountain] = useState<mountainData[]>([
    { id: 1, x: 0 },
    { id: 2, x: 1774 },
    { id: 3, x: 3540 },
  ]);

  const mountainMovement = () => {
    setMountain((prevMountain) => {
      return prevMountain.map((mountainView) => {
        const newX = mountainView.x - GAME_CONFIG.frontMountains.speed;

        if (newX + mountainWidth <= 0) {
          const rightMostMountain = Math.max(
            ...prevMountain.map((item) => item.x - 15)
          )

          return {
            ...mountainView,
            x: rightMostMountain + mountainWidth,
          };
        }
        return {
          ...mountainView,
          x: newX,
        }
      });
    });
  };

  useEffect(() => {
    if (!gameStarted) return;

    const interval = setInterval(
      mountainMovement,
      GAME_CONFIG.frontMountains.interval,
    );
    return () => clearInterval(interval);
  }, [gameStarted]);

  return mountain
}

