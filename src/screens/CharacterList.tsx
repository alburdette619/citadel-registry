import { Text } from "react-native";
import { useGetCharacters } from "../api/characters/useCharacters";
import { CharacterRow } from "../components/CharacterRow";
import { Character } from "../types/ricnAndMortyApi";

export const CharacterList = () => {
  const { data, isFetching, fetchNextPage, hasNextPage, isError, error } = useGetCharacters();
  const characters = data?.pages.flatMap(page => page.results) ?? [];

  if (isFetching || characters.length === 0) {
    return <Text>Loading...</Text>
  }

  if (isError) {
    return <Text>{error instanceof Error ? error.message : 'Something went wrong'}</Text>
  }

  return (
      <CharacterRow character={characters[0] as Character} />
  );
}