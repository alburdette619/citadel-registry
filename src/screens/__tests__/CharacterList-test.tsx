import { fireEvent, render, waitFor } from "@testing-library/react-native";
import React from "react";
import { useGetCharacters } from "../../api/characters/useCharacters";
import { CharacterList } from "../CharacterList";

// Mock only the hook
jest.mock("../../api/characters/useCharacters");

const baseMockCharacter = {
    id: 1,
    episode: [""],
    name: "Rick Sanchez",
    status: "Alive",
    species: "Human",
    type: "",
}

describe("CharacterList", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("shows loading indicator when loading", async () => {
        (useGetCharacters as jest.Mock).mockReturnValue({
            data: { pages: [{ results: [] }] },
            error: undefined,
            fetchNextPage: jest.fn(),
            hasNextPage: false,
            isError: false,
            isFetchingNextPage: false,
            isPending: true,
            refetch: jest.fn(),
        });

        const { getByTestId } = render(<CharacterList />);

        await waitFor(() =>
            expect(getByTestId("loading-indicator")).toBeTruthy()
        );
    });

    it("shows error indicator when error", () => {
        (useGetCharacters as jest.Mock).mockReturnValue({
            data: undefined,
            error: {},
            fetchNextPage: jest.fn(),
            hasNextPage: false,
            isError: true,
            isFetchingNextPage: false,
            isPending: false,
            refetch: jest.fn(),
        });

        const { getByTestId } = render(<CharacterList />);
        expect(getByTestId("error-indicator")).toBeTruthy();
    });

    it("shows empty state when no characters", () => {
        (useGetCharacters as jest.Mock).mockReturnValue({
            data: { pages: [{ results: [] }] },
            error: undefined,
            fetchNextPage: jest.fn(),
            hasNextPage: false,
            isError: false,
            isFetchingNextPage: false,
            isPending: false,
            refetch: jest.fn(),
        });

        const { getByTestId } = render(<CharacterList />);
        expect(getByTestId("empty-state")).toBeTruthy();
    });

    it("renders character rows when characters are present", () => {
        (useGetCharacters as jest.Mock).mockReturnValue({
            data: { pages: [{ results: [baseMockCharacter, { ...baseMockCharacter, id: 2, name: "Morty" }] }] },
            error: undefined,
            fetchNextPage: jest.fn(),
            hasNextPage: false,
            isError: false,
            isFetchingNextPage: false,
            isPending: false,
            refetch: jest.fn(),
        });

        const { getAllByTestId } = render(<CharacterList />);
        expect(getAllByTestId(/character-row/)).toHaveLength(2);
    });

    it("calls fetchNextPage when end reached and hasNextPage is true", () => {
        const fetchNextPage = jest.fn();
        (useGetCharacters as jest.Mock).mockReturnValue({
            data: { pages: [{ results: [baseMockCharacter] }] },
            error: undefined,
            fetchNextPage,
            hasNextPage: true,
            isError: false,
            isFetchingNextPage: false,
            isPending: false,
            refetch: jest.fn(),
        });

        const { getByTestId } = render(<CharacterList />);
        fireEvent(getByTestId("character-list"), "onEndReached");
        expect(fetchNextPage).toHaveBeenCalled();
    });

    it("shows loading indicator in footer when isFetchingNextPage", async () => {
        (useGetCharacters as jest.Mock).mockReturnValue({
            data: { pages: [{ results: [baseMockCharacter] }] },
            error: undefined,
            fetchNextPage: jest.fn(),
            hasNextPage: true,
            isError: false,
            isFetchingNextPage: true,
            isPending: false,
            refetch: jest.fn(),
        });

        const { getByTestId } = render(<CharacterList />);

        await waitFor(() =>
            expect(getByTestId("loading-indicator")).toBeTruthy()
        );
    });
});
