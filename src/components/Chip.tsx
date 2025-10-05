import { StyleSheet, Text, View } from "react-native";

export const Chip = ({ label }: { label: string }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#eee",
        borderRadius: 16,
        paddingVertical: 4,
        paddingHorizontal: 12,
        margin: 4,
    },
    label: {
        fontSize: 14,
    },
});