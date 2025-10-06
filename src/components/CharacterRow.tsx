import { useMemo } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { typographyStyles } from "../styles/typography";
import { Character } from "../types/ricnAndMortyApi";
import { Chip, ChipIcon } from "./Chip";

interface CharacterRowProps {
    character: Character
}

const IMAGE_SIZE = 150;
export const ROW_HEIGHT = IMAGE_SIZE + 16; // Image size + padding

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
        const isPlural = episode.length > 1;

        return `${episode.length} episode${isPlural ? "s" : ""}`
    }, [episode.length]);

    const [statusText, statusIcon] = useMemo((): [string, ChipIcon] => {
        // Assume unknown status by default.
        let icon: ChipIcon = 'account-question-outline';

        switch (status) {
            case "Alive":
                icon = "heart-outline";
                break;
            case "Dead":
                icon = "skull-outline";
                break;
        }

        // Capitalize first letter of status, case varies.
        return [status.slice(0, 1).toUpperCase() + status.slice(1), icon];
    }, [status]);

    return (
        <View style={styles.container} testID={`character-row-${name}`}>
            <Image
                source={{ uri: image }}
                style={styles.image}
            />
            <View style={styles.infoContainer}>
                <View style={styles.infoSubContainer}>
                    <Text numberOfLines={1} style={typographyStyles.primary}>{name}</Text>
                    <Text numberOfLines={1} style={typographyStyles.secondary}>{`${species} • ${gender}`}</Text>
                    <Chip containerStyle={styles.chipContainer} label={statusText} icon={statusIcon} />
                </View>
                <Text style={[typographyStyles.tertiary, styles.episodeCount]}>{episodeCountText}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flexDirection: "row", padding: 8 },
    chipContainer: { marginTop: 4 },
    image: { width: IMAGE_SIZE, height: IMAGE_SIZE },
    infoContainer: { marginLeft: 8, flexShrink: 1, flexGrow: 1, justifyContent: "space-between" },
    infoSubContainer: { flexShrink: 1 },
    episodeCount: { alignSelf: "flex-end" }
});