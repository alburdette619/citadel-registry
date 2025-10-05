import { Image, StyleSheet, Text, View } from "react-native";
import { typographyStyles } from "../styles/typography";
import { Character } from "../types/ricnAndMortyApi";
import { Chip } from "./Chip";

interface CharacterRowProps {
    character: Character
}

export const CharacterRow = ({ character }: CharacterRowProps) => {
    return (
        <View style={styles.container}>
            <Image
                source={{ uri: character.image }}
                style={styles.image}
            />
            <View style={styles.infoContainer}>
                <View style={styles.nameAndStatusContainer}>
                    <Text style={typographyStyles.primary}>{character.name}</Text>
                    <Chip label={character.status} />
                </View>
                <Text style={typographyStyles.secondary}>{`${character.species} • ${character.gender}`}</Text>
                <Text style={typographyStyles.tertiary}>{character.episode.length}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flexDirection: "row", padding: 8 },
    image: { width: 150, height: 150 },
    infoContainer: { flexGrow: 1, marginLeft: 8 },
    nameAndStatusContainer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }
});