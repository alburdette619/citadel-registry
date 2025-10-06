import { useCallback } from "react";
import { FlatList, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useGetCharacters } from "../api/characters/useCharacters";
import { CharacterRow } from "../components/CharacterRow";
import { Divider } from "../components/Divider";
import { rickAndMortyPalette } from "../constants/colors";
import { Character } from "../types/ricnAndMortyApi";

export const CharacterList = () => {
  const { data, isFetching, isFetchingNextPage, fetchNextPage, hasNextPage, isError, error } = useGetCharacters();
  const characters = data?.pages.flatMap(page => page.results || []) ?? [];


  const renderItem = useCallback(({ item }: { item: Character }) =>
    <CharacterRow character={item} />,
    []);

  const handleEndReached = useCallback(() => {
    if (hasNextPage) {
      fetchNextPage();
    }
  }, [fetchNextPage, hasNextPage]);

  if ((isFetching || characters.length === 0) && !isFetchingNextPage) {
    return <Text>Loading...</Text>
  }

  if (isError) {
    return <Text>{error instanceof Error ? error.message : 'Something went wrong'}</Text>
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: rickAndMortyPalette.darkBackground }}>
      <FlatList
        data={characters}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.5}
        ItemSeparatorComponent={Divider}
      />
      </SafeAreaView>
  )
}