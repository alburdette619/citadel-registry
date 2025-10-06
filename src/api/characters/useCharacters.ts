import { CharacterFilter } from "@/src/types/ricnAndMortyApi";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { getCharacterById, getCharacters } from "../rickAndMorty";

export const useGetCharacters = (filters: CharacterFilter = {}) => useInfiniteQuery(
    {
        initialPageParam: '',
        queryKey: ['characters', JSON.stringify(filters)],
        queryFn: ({ pageParam, signal }) => getCharacters({ cursor: pageParam, filters, signal, }),
        getNextPageParam: (lastPage) => lastPage.info?.next ?? null,
        getPreviousPageParam: (firstPage) => firstPage.info?.prev ?? null,
        placeholderData: (previousData) => previousData,
    }
)

export const useGetCharacterById = (id: number) => useQuery(
    {
        queryKey: ['character', id],
        queryFn: ({ signal }) => getCharacterById({ id, signal })
    }
)