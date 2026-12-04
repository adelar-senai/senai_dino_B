import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import FrontMountains from "@/components/FrontMountains";
import Dino from "@/components/dino";
import Ground from "@/components/ground";
import Obstacle from "@/components/obstacle";
import StartScreen from "@/components/startScreen";

import useDino from "@/hooks/useDino";
import { useBackgroundFrontMountains } from "@/hooks/useFrontMountains";
import useObstacles from "@/hooks/useObstacles";

export default function HomeScreen() {
  const [gameStarted, setGameStarted] = useState(false);

  const { dinoBottom, jump } = useDino();
  const { obstacles } = useObstacles(gameStarted);

  // Função do pulo
  const play = () => {
    setGameStarted(true);
  };

  const mountains = useBackgroundFrontMountains(gameStarted);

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

        {mountains.map((item) => (
          <FrontMountains key={item.id} x={item.x} />
        ))}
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
