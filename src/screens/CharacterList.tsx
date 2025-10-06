import { useDebouncedValue } from "@tanstack/react-pacer";
import { useCallback, useState } from "react";
import { FlatList, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useGetCharacters } from "../api/characters/useCharacters";
import { CharacterRow, ROW_HEIGHT } from "../components/CharacterRow";
import { Divider } from "../components/Divider";
import { ErrorIndicator } from "../components/ErrorIndicator";
import { LoadingIndicator } from "../components/LoadingIndicator";
import { SearchHeader } from "../components/SearchHeader";
import { rickAndMortyPalette } from "../constants/colors";
import { typographyStyles } from "../styles/typography";
import { Character } from "../types/ricnAndMortyApi";

export const CharacterList = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery] = useDebouncedValue(searchQuery, { wait: 400 });

  const { 
    data, 
    error, 
    fetchNextPage, 
    hasNextPage, 
    isError, 
    isFetchingNextPage, 
    isPending, 
    refetch, 
  } = useGetCharacters({ name: debouncedSearchQuery });
  const characters = data?.pages.flatMap(page => page.results || []) ?? [];
  const isLoading = isPending && !isFetchingNextPage;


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
    if (characters.length === 0) {
      return <Text style={[typographyStyles.primary, styles.empty]}>&quot;The vast majority of space is empty&quot; - Rick Sanchez</Text>;
    }
    else if (isLoading) {
      return renderLoadingIndicator();
    } else if (isError) {
      return <ErrorIndicator onRetry={refetch} />;
    }

    return null;
  }, [
    characters.length,
    isLoading,
    isError,
    renderLoadingIndicator,
    refetch
  ]);

  console.log({ isLoading, isError, error, charactersLength: characters.length });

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
        ListHeaderComponent={<SearchHeader query={searchQuery} setQuery={setSearchQuery} />}
        ListHeaderComponentStyle={isError || isLoading ? styles.headerHidden : undefined}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.5}
        renderItem={renderItem}
        stickyHeaderIndices={[0]}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: rickAndMortyPalette.darkBackground },
  empty: { textAlign: 'center', paddingHorizontal: 16 },
  listContent: { flexGrow: 1, paddingHorizontal: 16 },
  listContentNoData: { justifyContent: 'center', alignItems: 'center' },
  listFooter: { marginTop: 16 },
  headerHidden: {
    height: 0,
    opacity: 0,
    pointerEvents: 'none',
  },
});