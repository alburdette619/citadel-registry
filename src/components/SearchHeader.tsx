import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { memo, useCallback } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { rickAndMortyPalette } from "../constants/colors";

interface SearchHeaderProps {
    hidden?: boolean;
    query: string;
    setQuery: (query: string) => void;
}

const SearchHeaderComponent = ({ hidden, query, setQuery }: SearchHeaderProps) => {
    const handleClear = useCallback(() => {
        setQuery('');
    }, [setQuery]);

    return (
        <View style={[styles.container, hidden && styles.headerHidden]}>
            <TextInput
                clearButtonMode="while-editing"
                editable={!hidden}
                onChangeText={setQuery}
                placeholder="Search"
                placeholderTextColor={rickAndMortyPalette.neutral}
                style={styles.searchInput}
                value={query}
            />
            <MaterialCommunityIcons
                color={rickAndMortyPalette.neutral}
                name="close-circle-outline"
                onPress={handleClear}
                size={24}
            />
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        backgroundColor: rickAndMortyPalette.darkBackground,
        flexDirection: 'row',
        gap: 4,
        marginBottom: 16,
        marginHorizontal: 16,
    },
    headerHidden: {
        height: 0,
        opacity: 0,
        pointerEvents: 'none',
    },
    searchInput: {
        color: rickAndMortyPalette.neutral,
        borderColor: rickAndMortyPalette.neutral,
        borderWidth: 1,
        borderRadius: 8,
        flex: 1,
        height: 40,
        paddingHorizontal: 8
    }
});

export const SearchHeader = memo(SearchHeaderComponent);