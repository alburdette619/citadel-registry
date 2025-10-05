import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StyleSheet, Text, View } from "react-native";

interface ChipProps {
    icon?:  keyof typeof MaterialCommunityIcons.glyphMap;
    label: string;
}

export const Chip = ({ icon, label }: ChipProps) => {
    return (
        <View style={styles.container}>
            {icon && <MaterialCommunityIcons name={icon} size={16} style={styles.icon} />}
            <Text style={styles.label}>{label.trim()}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        backgroundColor: "#eee",
        borderRadius: 16,
        flexDirection: "row",
        paddingVertical: 4,
        paddingHorizontal: 12,
        margin: 4,
    },
    label: {
        fontSize: 14,
    },
    icon: {
        marginRight: 4,
    },
});