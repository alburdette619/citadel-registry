import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StyleSheet, Text, View, ViewStyle } from "react-native";
import { rickAndMortyPalette } from '../constants/colors';

export type ChipIcon = keyof typeof MaterialCommunityIcons.glyphMap;

export interface ChipProps {
    containerStyle?: ViewStyle
    icon?: ChipIcon;
    label: string;
}

export const Chip = ({ containerStyle, icon, label }: ChipProps) => {
    return (
        <View style={[styles.container, containerStyle]}>
            {icon && <MaterialCommunityIcons name={icon} size={16} style={styles.icon} />}
            <Text style={styles.label}>{label.trim()}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        backgroundColor: rickAndMortyPalette.neutral,
        borderRadius: 16,
        flexDirection: "row",
        paddingVertical: 4,
        paddingHorizontal: 12,
        alignSelf: "flex-start",
    },
    label: {
        fontSize: 14,
    },
    icon: {
        marginRight: 4,
    },
});