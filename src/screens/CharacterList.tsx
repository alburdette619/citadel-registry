import { useCallback } from "react";
import { FlatList, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useGetCharacters } from "../api/characters/useCharacters";
import { CharacterRow, ROW_HEIGHT } from "../components/CharacterRow";
import { Divider } from "../components/Divider";
import { LoadingIndicator } from "../components/LoadingIndicator";
import { rickAndMortyPalette } from "../constants/colors";
import { Character } from "../types/ricnAndMortyApi";

export const CharacterList = () => {
  const { data, isFetching, isFetchingNextPage, fetchNextPage, hasNextPage, isError, error } = useGetCharacters();
  const characters = data?.pages.flatMap(page => page.results || []) ?? [];
  const isLoading = isFetching && !isFetchingNextPage && characters.length === 0;


  const renderItem = useCallback(({ item }: { item: Character }) =>
    <CharacterRow character={item} />,
    []);

  const handleEndReached = useCallback(() => {
    if (hasNextPage) {
      fetchNextPage();
    }
  }, [fetchNextPage, hasNextPage]);

  const renderLoadingIndicator = useCallback((size?: number) => {
    return <LoadingIndicator size={size} />;
  }, []);

  if (isError) {
    return <Text>{error instanceof Error ? error.message : 'Something went wrong'}</Text>
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        contentContainerStyle={[styles.listContent, isLoading && styles.listContentLoading]}
        data={characters}
        getItemLayout={(_, index) => (
          { length: ROW_HEIGHT, offset: ROW_HEIGHT * index, index }
        )}
        ItemSeparatorComponent={Divider}
        keyExtractor={item => item.id.toString()}
        ListEmptyComponent={renderLoadingIndicator}
        ListFooterComponent={isFetchingNextPage ? () => renderLoadingIndicator(50) : null}
        ListFooterComponentStyle={styles.listFooter}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.5}
        renderItem={renderItem}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: rickAndMortyPalette.darkBackground },
  listContent: { flexGrow: 1, paddingBottom: 16 },
  listContentLoading: { justifyContent: 'center', alignItems: 'center' },
  listFooter: { marginTop: 16 },
});