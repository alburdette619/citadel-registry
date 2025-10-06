import { useCallback } from "react";
import { FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useGetCharacters } from "../api/characters/useCharacters";
import { CharacterRow, ROW_HEIGHT } from "../components/CharacterRow";
import { Divider } from "../components/Divider";
import { ErrorIndicator } from "../components/ErrorIndicator";
import { LoadingIndicator } from "../components/LoadingIndicator";
import { rickAndMortyPalette } from "../constants/colors";
import { Character } from "../types/ricnAndMortyApi";

export const CharacterList = () => {
  const { data, isFetching, isFetchingNextPage, fetchNextPage, hasNextPage, isError, refetch } = useGetCharacters();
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

  const renderEmptyState = useCallback(() => {
    if (isLoading) {
      return renderLoadingIndicator();
    } else if (isError) {
      return <ErrorIndicator onRetry={refetch} />;
    }
  }, [
    isLoading,
    isError,
    renderLoadingIndicator,
    refetch
  ]);

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        contentContainerStyle={[styles.listContent, (isLoading || isError) && styles.listContentNoData]}
        data={characters}
        getItemLayout={(_, index) => (
          { length: ROW_HEIGHT, offset: ROW_HEIGHT * index, index }
        )}
        ItemSeparatorComponent={Divider}
        keyExtractor={item => item.id.toString()}
        ListEmptyComponent={renderEmptyState}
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
  container: { flex: 1, backgroundColor: rickAndMortyPalette.darkBackground, paddingHorizontal: 16 },
  listContent: { flexGrow: 1, paddingBottom: 16 },
  listContentNoData: { justifyContent: 'center', alignItems: 'center' },
  listFooter: { marginTop: 16 },
});