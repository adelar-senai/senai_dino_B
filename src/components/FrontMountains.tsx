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
    bottom: 202,
    zIndex: 1,
  },

  frontMountainImage: {
    width: 1774,
    height: 887,
  },
})

