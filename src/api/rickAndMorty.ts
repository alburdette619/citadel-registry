import { Character, RickAndMortyInfo } from '../types/ricnAndMortyApi';
import { rickAndMortyClient } from './client';
import { handleApiError } from './errorHandler';

export const getCharacters = async ({ cursor, signal }: { cursor: string | null; signal: AbortSignal }): Promise<RickAndMortyInfo<Character[]>> => {
    try {
        // If no cursor is provided, default to the first page
        const endpoint = cursor ?? '/character';

        console.log(`Fetching characters from: ${endpoint}`);

        const { data } = await rickAndMortyClient.get<RickAndMortyInfo<Character[]>>(endpoint, { signal });
        return data;
    } catch (e: unknown) {
        throw handleApiError(e);
    }
}

export const getCharacterById = async ({ id, signal }: { id: number; signal: AbortSignal }) => {
    try {
        const { data } = await rickAndMortyClient.get(`/character/${id}`, { signal });
        return data;
    } catch (e: unknown) {
        throw handleApiError(e);
    }
}
