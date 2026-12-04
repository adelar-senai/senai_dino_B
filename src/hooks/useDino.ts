
import { useRef, useState } from "react";
import { Animated } from "react-native";
import { GAME_CONFIG } from "../constants/gameConfig";

export default function useDino(score: number = 0) {
  const dinoBottom = useRef(
    new Animated.Value(GAME_CONFIG.dino.initialBottom),
  ).current;

  const resetDino = () => {
    dinoBottom.stopAnimation();
    dinoBottom.setValue(GAME_CONFIG.dino.initialBottom);
  };

  const [isJumping, setIsJumping] = useState(false);

  // A altura aumenta gradualmente conforme o score.
  const jumpHeight =
    GAME_CONFIG.dino.jumpHeight + Math.min(score * 0.15, 40);

  const jump = () => {
    if (isJumping) return;

    setIsJumping(true);

    Animated.sequence([
      Animated.timing(dinoBottom, {
        toValue: jumpHeight,
        duration: GAME_CONFIG.dino.jumpDuration,
        useNativeDriver: false,
      }),

      Animated.delay(70),

      Animated.timing(dinoBottom, {
        toValue: GAME_CONFIG.dino.initialBottom,
        duration: GAME_CONFIG.dino.fallDuration,
        useNativeDriver: false,
      }),
    ]).start(() => {
      setIsJumping(false);
    });
  };

  return {
    dinoBottom,
    isJumping,
    jump,
    resetDino,
  };
}
