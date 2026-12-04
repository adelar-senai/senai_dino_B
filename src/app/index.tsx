import { useEffect, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import FrontMountains from "@/components/FrontMountains";
import BackMountains from "@/components/BackMountains";
import Dino from "@/components/dino";
import Ground from "@/components/ground";
import Obstacle from "@/components/obstacle";
import StartScreen from "@/components/startScreen";
import GameOverScreen from "@/components/gameOverScreen";
import BackgroundSky from "@/components/Sky";

import useDino from "@/hooks/useDino";
import { useBackgroundFrontMountains } from "@/hooks/useFrontMountains";
import { useBackgroundBackMountains } from "@/hooks/useBackMountains";
import useObstacles from "@/hooks/useObstacles";
import useCollision from "@/hooks/useCollision";

export default function HomeScreen() {
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const { dinoBottom, jump, resetDino } = useDino();
  const { obstacles, resetObstacles } = useObstacles(gameStarted);
  const { collision, resetCollision } = useCollision(obstacles, dinoBottom);

  useEffect(() => {
    if (!collision) return;

    console.log("COLISÃO DETECTADA! GAME OVER!");
    setGameOver(true);
  }, [collision]);

  const play = () => {
    setGameStarted(true);
  };

  const frontMountains = useBackgroundFrontMountains(gameStarted);
  const backMountains = useBackgroundBackMountains(gameStarted);

  const restart = () => {
    setGameOver(false);
    resetCollision();
    resetObstacles();
    resetDino();  
  };
  if (gameOver) {
    return <GameOverScreen onRestart={restart} />;
  }
  if (!gameStarted) {
    return <StartScreen onPlay={play} />;
  }

  return (
    <View style={styles.container}>
      <Pressable style={styles.gameContainer} onPress={jump}>
        <Ground />

        {obstacles.map((obstacle) => (
          <Obstacle key={obstacle.id} x={obstacle.x} count={obstacle.count} />
        ))}

        <Dino bottom={dinoBottom} />

        {frontMountains.map((item) => (
          <FrontMountains key={item.id} x={item.x} />
        ))}

        {backMountains.map((item) => (
          <BackMountains key={item.id} x={item.x} />
        ))}

        <BackgroundSky />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },

  gameContainer: {
    flex: 1,
    backgroundColor: "#fff",
    position: "relative",
    overflow: "hidden",
  },
});
