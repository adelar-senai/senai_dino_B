import { GAME_CONFIG } from "@/constants/gameConfig";
import { Image, StyleSheet, View } from "react-native";

type Props = {
  x: number;
};

export default function FrontMountains({x}: Props) {
  return (
    <View
      style={[
        styles.frontMountain,
        { left: x }
      ]}
    >
      <Image
        source={require('@/assets/images/front-mountains.png')}
        style={styles.frontMountainImage}
        resizeMode= "stretch"
      />
    </View>
  )
};

const styles = StyleSheet.create({
  frontMountain: {
    position: "absolute",
    bottom: GAME_CONFIG.frontMountains.bottom,
    zIndex: GAME_CONFIG.frontMountains.zIndex,
  },

  frontMountainImage: {
    width: GAME_CONFIG.frontMountains.width,
    height: GAME_CONFIG.frontMountains.height,
  },
})

