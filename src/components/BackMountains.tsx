import { Image, StyleSheet, View } from "react-native";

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
    bottom: 240,
    zIndex: 0,
  },

  backMountainImage: {
    width: 1774,
    height: 887,
  },
})

