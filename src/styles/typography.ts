import { StyleSheet } from "react-native";
import { rickAndMortyPalette } from "../constants/colors";

export const typographyStyles = StyleSheet.create({
    primary: {
        fontSize: 18,
        lineHeight: 24,
        fontWeight: '600',
        color: rickAndMortyPalette.portalGreen,
    },
    secondary: {
        fontSize: 14,
        lineHeight: 20,
        color: rickAndMortyPalette.neutral,
    },
    tertiary: {
        fontSize: 12,
        lineHeight: 16,
        color: rickAndMortyPalette.neutral,
    },
});