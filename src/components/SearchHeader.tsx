import { memo } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { rickAndMortyPalette } from "../constants/colors";

interface SearchHeaderProps {
    query: string;
    setQuery: (query: string) => void;
}

const SearchHeaderComponent = ({ query, setQuery }: SearchHeaderProps) => {
    return (
        <View style={{ backgroundColor: rickAndMortyPalette.darkBackground }}>
            <TextInput
                placeholder="Search"
                placeholderTextColor={rickAndMortyPalette.neutral}
                style={styles.searchInput}
                value={query}
                onChangeText={setQuery}
            />
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        backgroundColor: rickAndMortyPalette.darkBackground,
    },
    searchInput: {
        color: rickAndMortyPalette.neutral,
        borderColor: rickAndMortyPalette.neutral,
        borderWidth: 1,
        borderRadius: 8,
        height: 40,
        marginBottom: 16,
        paddingHorizontal: 8
    }
});

export const SearchHeader = memo(SearchHeaderComponent);