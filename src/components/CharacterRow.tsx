import { useMemo } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { typographyStyles } from "../styles/typography";
import { Character } from "../types/ricnAndMortyApi";
import { Chip } from "./Chip";

interface CharacterRowProps {
    character: Character
}

export const CharacterRow = ({ character }: CharacterRowProps) => {
    const {
        episode,
        gender,
        image,
        name,
        species,
        status
    } = character

    const episodeCountText = useMemo(() => {
        const isPlural = episode.length !== 1;

        return `${episode.length} episode${isPlural ? "s" : ""}`
    }, [episode.length]);

    const statusIcon = useMemo(() => {
        switch (status) {
            case "Alive":
                return "heart-outline";
            case "Dead":
                return "skull-outline";
            case "unknown":
            default:
                return "account-question-outline";
        }
    }, [status]);

    return (
        <View style={styles.container}>
            <Image
                source={{ uri: image }}
                style={styles.image}
            />
            <View style={styles.infoContainer}>
                <View>
                    <Text numberOfLines={1} style={typographyStyles.primary}>{name}</Text>
                    <View style={styles.statusContainer}>
                        <Text style={typographyStyles.secondary}>{`${species} • ${gender}`}</Text>
                        <Chip label={status} icon={statusIcon} />
                    </View>
                </View>
                <Text style={[typographyStyles.tertiary, styles.episodeCount]}>{episodeCountText}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flexDirection: "row", padding: 8 },
    image: { width: 150, height: 150 },
    infoContainer: { marginLeft: 8, flexShrink: 1, flexGrow: 1, justifyContent: "space-between" },
    infoSubContainer: { justifyContent: "space-between" },
    statusContainer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    episodeCount: { alignSelf: "flex-end" }
});