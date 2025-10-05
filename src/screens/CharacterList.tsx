import { Text } from "react-native";
import { useGetCharacters } from "../api/characters/useCharacters";

export const CharacterList = () => {
  const { data, isFetching, fetchNextPage, hasNextPage, isError, error } = useGetCharacters();
  const characters = data?.pages.flatMap(page => page.results) ?? [];

  return (
    <>
      <Text>{`Character Details Screen: ${isFetching ? 'Loading...' : JSON.stringify(characters[0])}`}</Text>
      <Text>{`${isError ? `Error... ${error.message}` : ''}`}</Text>
    </>
  );
}