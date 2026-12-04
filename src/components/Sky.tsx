import { Image, StyleSheet, View } from "react-native";

export default function BackgroundSky() {
  return (
    <View
      style={[
        styles.sky,
      ]}
    >
      <Image
        source={require('@/assets/images/backgroundSky.png')}
        style={styles.skyImage}
        resizeMode= "stretch"
      />
    </View>
  )
};

const styles = StyleSheet.create({
  sky: {
    position: "absolute",
    bottom: 350,
    zIndex: 0,
  },

  skyImage: {
    width: 1599,
    height: 335,
  },
})

