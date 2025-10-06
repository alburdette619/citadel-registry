import { StyleSheet, View } from "react-native";
import { rickAndMortyPalette } from "../constants/colors";

export const Divider = () => {
  return <View style={styles.divider} />;
};

const styles = StyleSheet.create({
  divider: {
    height: 1,
    backgroundColor: rickAndMortyPalette.neutral,
    width: "100%",
  },
});
