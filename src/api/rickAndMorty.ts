import { isAxiosError } from 'axios';
import qs from 'qs';
import { Character, CharacterFilter, RickAndMortyInfo } from '../types/ricnAndMortyApi';
import { rickAndMortyClient } from './client';
import { handleApiError } from './errorHandler';
import { emptyResults } from './helpers/emptyResult';

export const getCharacters = async ({ cursor, filters, signal }: { cursor: string | null; filters: CharacterFilter; signal: AbortSignal }): Promise<RickAndMortyInfo<Character[]>> => {
    try {
        const params = qs.stringify(filters);

        // If no cursor is provided, default to the first page
        const endpoint = cursor || `/character${params ? `?${params}` : ''}`;

        const { data } = await rickAndMortyClient.get<RickAndMortyInfo<Character[]>>(endpoint, { signal });
        return data;
    } catch (e: unknown) {
        if (isAxiosError(e) && e.response?.status === 404) {
            // Return an empty result set if no characters match the filter criteria.
            return emptyResults<Character>();
        }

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
