import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { getCharacterById, getCharacters } from "../rickAndMorty";

export const useGetCharacters = () => useInfiniteQuery(
    {
        initialPageParam: '0', 
        queryKey: ['characters'], 
        queryFn: ({ pageParam, signal }) => getCharacters({ cursor: pageParam , signal }),
        getNextPageParam: (lastPage) => lastPage.info?.next ?? null, 
        getPreviousPageParam: (firstPage) => firstPage.info?.prev ?? null
    }
)

export const useGetCharacterById = (id: number) => useQuery(
    {
        queryKey: ['character', id],
        queryFn: ({ signal }) => getCharacterById({ id, signal })
    }
)