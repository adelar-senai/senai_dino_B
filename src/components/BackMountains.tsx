import { Image, StyleSheet, View } from "react-native";
import { GAME_CONFIG } from "@/constants/gameConfig";

type Props = {
  x: number;
};

export default function BackMountains({x}: Props) {
  return (
    <View
      style={[
        styles.backMountain,
        { left: x }
      ]}
    >
      <Image
        source={require('@/assets/images/back-mountains.png')}
        style={styles.backMountainImage}
        resizeMode= "stretch"
      />
    </View>
  )
};

const styles = StyleSheet.create({
  backMountain: {
    position: "absolute",
    bottom: GAME_CONFIG.backMountains.bottom,
    zIndex: GAME_CONFIG.backMountains.zIndex,
  },

  backMountainImage: {
    width: GAME_CONFIG.backMountains.width,
    height: GAME_CONFIG.backMountains.height,
  },
})

