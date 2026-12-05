  import { useEffect, useState } from "react";
  import { Pressable, StyleSheet, View, Text } from "react-native";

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
  const [score, setScore] = useState(0);

  const { dinoBottom, jump, resetDino } = useDino(score);
  const { obstacles, resetObstacles } = useObstacles(gameStarted && !gameOver, score);
  const { collision, resetCollision } = useCollision(obstacles, dinoBottom);

  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const timer = setInterval(() => {
      setScore((prevScore) => prevScore + 1);
    }, 100);

    return () => clearInterval(timer);
  }, [gameStarted, gameOver]);


    useEffect(() => {
      if (!collision) return;

      console.log("COLISÃO DETECTADA! GAME OVER!");
      setGameOver(true);
    }, [collision]);

    const play = () => {
      setGameStarted(true);
      setScore(0);
    };

    const frontMountains = useBackgroundFrontMountains(gameStarted);
    const backMountains = useBackgroundBackMountains(gameStarted);

    const restart = () => {
      setGameOver(false);
      resetCollision();
      resetObstacles();
      resetDino();  
      setScore(0);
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
          <Text style={styles.score}>
    SCORE: {score}
  </Text>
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
        </Pressable>
      </View>
    );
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
    score: {
    position: "absolute",
    top: 30,
    right: 30,
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    zIndex: 10,
  },
  });
