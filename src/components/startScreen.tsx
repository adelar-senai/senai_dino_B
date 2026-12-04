
import { Image, Pressable, StyleSheet, View } from "react-native";

type Props = {
  onPlay: () => void;
};

export default function StartScreen({ onPlay }: Props) {
  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/StartScreen.png")}
        style={styles.startBackground}
      />

      <Pressable style={styles.playButton} onPress={onPlay}>
        <Image
          source={require("@/assets/images/play_dino.png")}
          style={styles.playButtonImage}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },

  startBackground: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    position: "absolute",
  },

  playButton: {
    width: 200,
    height: 200,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },

  playButtonImage: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
});
